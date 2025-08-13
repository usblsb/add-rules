import * as vscode from "vscode";

export function elsRegisterRuleAdminCommands(
	rulesFolderUri: vscode.Uri
): vscode.Disposable[] {
	const addRule = vscode.commands.registerCommand(
		"add-rules.addRule",
		async () => {
			const name = await vscode.window.showInputBox({
				prompt: "Nombre del archivo de regla (ej: nueva-regla.md)",
				validateInput: (v) => (v ? undefined : "Requerido"),
			});
			if (!name) {
				return;
			}
			const target = vscode.Uri.joinPath(rulesFolderUri, name);

			// Webview con textarea de varias líneas (evita diálogo de Guardar)
			const panel = vscode.window.createWebviewPanel(
				"addRulesNewRule",
				`Add Rules: Add new Rule — ${name}`,
				vscode.ViewColumn.Active,
				{ enableScripts: true }
			);

			panel.webview.html = buildTextareaHtml(name);
			const sub = panel.webview.onDidReceiveMessage(async (msg) => {
				if (msg?.type === "save") {
					await vscode.workspace.fs.writeFile(
						target,
						Buffer.from(String(msg.content || ""), "utf8")
					);
					vscode.window.showInformationMessage(`Regla creada: ${name}`);
					panel.dispose();
				}
				if (msg?.type === "cancel") {
					panel.dispose();
				}
			});
			panel.onDidDispose(() => sub.dispose());
		}
	);

	const removeRule = vscode.commands.registerCommand(
		"add-rules.removeRule",
		async () => {
			const entries = await vscode.workspace.fs.readDirectory(rulesFolderUri);
			const files = entries
				.filter(([_, t]) => t === vscode.FileType.File)
				.map(([n]) => n);
			if (files.length === 0) {
				vscode.window.showInformationMessage("No hay reglas en reglas_llm.");
				return;
			}
			const pick = await vscode.window.showQuickPick(files, {
				placeHolder: "Selecciona regla a eliminar",
			});
			if (!pick) {
				return;
			}
			await vscode.workspace.fs.delete(
				vscode.Uri.joinPath(rulesFolderUri, pick)
			);
			vscode.window.showInformationMessage(`Regla eliminada: ${pick}`);
		}
	);

	return [addRule, removeRule];
}

function guessLanguageFromName(name: string): string | undefined {
	const lower = name.toLowerCase();
	if (lower.endsWith(".md")) return "markdown";
	if (lower.endsWith(".json")) return "json";
	if (lower.endsWith(".txt")) return "plaintext";
	return undefined;
}

function buildTextareaHtml(name: string): string {
	const langHint = guessLanguageFromName(name) || "plaintext";
	return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Nueva regla</title>
  <style>
    body { font-family: var(--vscode-font-family); color: var(--vscode-foreground); background: var(--vscode-editor-background); margin: 0; padding: 16px; }
    h2 { margin: 0 0 8px; font-size: 14px; }
    .hint { opacity: 0.8; margin-bottom: 8px; }
    textarea { width: 100%; height: 8em; resize: vertical; box-sizing: border-box; color: var(--vscode-input-foreground); background: var(--vscode-input-background); border: 1px solid var(--vscode-input-border); padding: 8px; font-family: var(--vscode-editor-font-family); font-size: var(--vscode-editor-font-size); }
    .actions { margin-top: 12px; display: flex; gap: 8px; }
    button { padding: 6px 12px; cursor: pointer; }
  </style>
  </head>
  <body>
    <h2>Escribir o pegar regla</h2>
    <div class="hint">Archivo: <strong>${name}</strong> — tipo: ${langHint}</div>
    <textarea id="content" placeholder="Escribe o pega la regla aquí..."></textarea>
    <div class="actions">
      <button id="save">Guardar</button>
      <button id="cancel">Cancelar</button>
    </div>
    <script>
      const vscode = acquireVsCodeApi();
      document.getElementById('save').addEventListener('click', () => {
        const content = document.getElementById('content').value;
        vscode.postMessage({ type: 'save', content });
      });
      document.getElementById('cancel').addEventListener('click', () => {
        vscode.postMessage({ type: 'cancel' });
      });
      document.getElementById('content').focus();
    </script>
  </body>
  </html>`;
}
