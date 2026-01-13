import * as vscode from "vscode";
import { jl_saveRule, jl_deleteRule, jl_loadGlobalRules, jl_loadWorkspaceRules, RuleEntry } from "../../rules/rulesRegistry";

/**
 * Registers all rule administration commands.
 * @param workspaceRulesUri - URI to the workspace rules directory (reglas_llm)
 * @param globalStorageUri - URI to the extension's global storage
 * @returns Array of Disposable commands
 */
export function elsRegisterRuleAdminCommands(
	workspaceRulesUri: vscode.Uri,
	globalStorageUri: vscode.Uri
): vscode.Disposable[] {
	const globalRulesUri = vscode.Uri.joinPath(globalStorageUri, "rules");

	// Command: Add new global rule
	const addGlobalRule = vscode.commands.registerCommand(
		"add-rules.addGlobalRule",
		async () => {
			const name = await vscode.window.showInputBox({
				prompt: "Nombre del archivo de regla global (ej: mi-regla.md)",
				validateInput: (v) => (v ? undefined : "Requerido"),
			});
			if (!name) {
				return;
			}
			const target = vscode.Uri.joinPath(globalRulesUri, name);

			// Open webview with textarea for rule content
			const panel = vscode.window.createWebviewPanel(
				"addRulesNewGlobalRule",
				`Nueva Regla Global — ${name}`,
				vscode.ViewColumn.Active,
				{ enableScripts: true }
			);

			panel.webview.html = jl_buildTextareaHtml(name, "global");
			const sub = panel.webview.onDidReceiveMessage(async (msg) => {
				if (msg?.type === "save") {
					try {
						await vscode.workspace.fs.createDirectory(globalRulesUri);
					} catch { }
					await vscode.workspace.fs.writeFile(
						target,
						Buffer.from(String(msg.content || ""), "utf8")
					);
					vscode.window.showInformationMessage(`Regla global creada: ${name}`);
					panel.dispose();
				}
				if (msg?.type === "cancel") {
					panel.dispose();
				}
			});
			panel.onDidDispose(() => sub.dispose());
		}
	);

	// Command: Add new workspace rule (legacy addRule)
	const addRule = vscode.commands.registerCommand(
		"add-rules.addRule",
		async () => {
			const name = await vscode.window.showInputBox({
				prompt: "Nombre del archivo de regla del proyecto (ej: nueva-regla.md)",
				validateInput: (v) => (v ? undefined : "Requerido"),
			});
			if (!name) {
				return;
			}
			const target = vscode.Uri.joinPath(workspaceRulesUri, name);

			const panel = vscode.window.createWebviewPanel(
				"addRulesNewRule",
				`Add Rules: Add new Rule — ${name}`,
				vscode.ViewColumn.Active,
				{ enableScripts: true }
			);

			panel.webview.html = jl_buildTextareaHtml(name, "workspace");
			const sub = panel.webview.onDidReceiveMessage(async (msg) => {
				if (msg?.type === "save") {
					try {
						await vscode.workspace.fs.createDirectory(workspaceRulesUri);
					} catch { }
					await vscode.workspace.fs.writeFile(
						target,
						Buffer.from(String(msg.content || ""), "utf8")
					);
					vscode.window.showInformationMessage(`Regla del proyecto creada: ${name}`);
					panel.dispose();
				}
				if (msg?.type === "cancel") {
					panel.dispose();
				}
			});
			panel.onDidDispose(() => sub.dispose());
		}
	);

	// Command: Remove rule (supports both global and workspace)
	const removeRule = vscode.commands.registerCommand(
		"add-rules.removeRule",
		async () => {
			// Load rules from both sources
			const globalRules = await jl_loadGlobalRules(globalStorageUri);
			const workspaceRules = await jl_loadWorkspaceRules(
				vscode.workspace.workspaceFolders?.[0]?.uri || vscode.Uri.file("")
			);

			const allRules = [...globalRules, ...workspaceRules];

			if (allRules.length === 0) {
				vscode.window.showInformationMessage("No hay reglas para eliminar.");
				return;
			}

			const pick = await vscode.window.showQuickPick(
				allRules.map((r) => ({
					label: r.name,
					description: r.source === "global" ? "🌐 Global" : "📂 Proyecto",
					detail: r.path,
					rule: r,
				})),
				{ placeHolder: "Selecciona regla a eliminar" }
			);

			if (!pick) {
				return;
			}

			const confirm = await vscode.window.showWarningMessage(
				`¿Eliminar "${pick.label}" (${pick.description})?`,
				{ modal: true },
				"Eliminar"
			);

			if (confirm === "Eliminar") {
				await jl_deleteRule(pick.rule);
				vscode.window.showInformationMessage(`Regla eliminada: ${pick.label}`);
			}
		}
	);

	// Command: Edit rule (opens in editor)
	const editRule = vscode.commands.registerCommand(
		"add-rules.editRule",
		async () => {
			// Load rules from both sources
			const globalRules = await jl_loadGlobalRules(globalStorageUri);
			const workspaceRules = await jl_loadWorkspaceRules(
				vscode.workspace.workspaceFolders?.[0]?.uri || vscode.Uri.file("")
			);

			const allRules = [...globalRules, ...workspaceRules];

			if (allRules.length === 0) {
				vscode.window.showInformationMessage("No hay reglas para editar.");
				return;
			}

			const pick = await vscode.window.showQuickPick(
				allRules.map((r) => ({
					label: r.name,
					description: r.source === "global" ? "🌐 Global" : "📂 Proyecto",
					detail: r.path,
					rule: r,
				})),
				{ placeHolder: "Selecciona regla a editar" }
			);

			if (!pick) {
				return;
			}

			// Open rule in editor
			const doc = await vscode.workspace.openTextDocument(vscode.Uri.file(pick.rule.path));
			await vscode.window.showTextDocument(doc);
		}
	);

	// Command: Import rule from external file
	const importRule = vscode.commands.registerCommand(
		"add-rules.importRule",
		async () => {
			const files = await vscode.window.showOpenDialog({
				canSelectMany: true,
				filters: {
					"Rule files": ["md", "json", "txt", "yaml", "yml"],
					"All files": ["*"],
				},
				openLabel: "Importar",
			});

			if (!files || files.length === 0) {
				return;
			}

			const destination = await vscode.window.showQuickPick(
				[
					{ label: "🌐 Reglas Globales", value: "global" as const },
					{ label: "📂 Reglas del Proyecto", value: "workspace" as const },
				],
				{ placeHolder: "¿Dónde importar las reglas?" }
			);

			if (!destination) {
				return;
			}

			const destDir =
				destination.value === "global" ? globalRulesUri : workspaceRulesUri;

			// Ensure directory exists
			try {
				await vscode.workspace.fs.createDirectory(destDir);
			} catch { }

			let imported = 0;
			for (const file of files) {
				const name = file.path.split("/").pop() || "imported-rule.md";
				const content = await vscode.workspace.fs.readFile(file);
				const target = vscode.Uri.joinPath(destDir, name);
				await vscode.workspace.fs.writeFile(target, content);
				imported++;
			}

			vscode.window.showInformationMessage(
				`Importadas ${imported} regla(s) a ${destination.label}`
			);
		}
	);

	return [addGlobalRule, addRule, removeRule, editRule, importRule];
}

/**
 * Guesses the language from the file extension.
 * @param name - Filename
 * @returns Language identifier or undefined
 */
function jl_guessLanguageFromName(name: string): string | undefined {
	const lower = name.toLowerCase();
	if (lower.endsWith(".md")) return "markdown";
	if (lower.endsWith(".json")) return "json";
	if (lower.endsWith(".txt")) return "plaintext";
	if (lower.endsWith(".yaml") || lower.endsWith(".yml")) return "yaml";
	return undefined;
}

/**
 * Builds the HTML for the textarea webview.
 * @param name - Filename
 * @param source - Source type (global or workspace)
 * @returns HTML string
 */
function jl_buildTextareaHtml(name: string, source: "global" | "workspace"): string {
	const langHint = jl_guessLanguageFromName(name) || "plaintext";
	const sourceLabel = source === "global" ? "🌐 Global" : "📂 Proyecto";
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
    .source-badge { display: inline-block; padding: 2px 8px; border-radius: 4px; background: var(--vscode-badge-background); color: var(--vscode-badge-foreground); font-size: 12px; margin-left: 8px; }
    textarea { width: 100%; height: 300px; resize: vertical; box-sizing: border-box; color: var(--vscode-input-foreground); background: var(--vscode-input-background); border: 1px solid var(--vscode-input-border); padding: 8px; font-family: var(--vscode-editor-font-family); font-size: var(--vscode-editor-font-size); }
    .actions { margin-top: 12px; display: flex; gap: 8px; }
    button { padding: 6px 12px; cursor: pointer; border: none; border-radius: 4px; }
    button#save { background: var(--vscode-button-background); color: var(--vscode-button-foreground); }
    button#save:hover { background: var(--vscode-button-hoverBackground); }
    button#cancel { background: var(--vscode-button-secondaryBackground); color: var(--vscode-button-secondaryForeground); }
  </style>
</head>
<body>
  <h2>Escribir o pegar regla <span class="source-badge">${sourceLabel}</span></h2>
  <div class="hint">Archivo: <strong>${name}</strong> — tipo: ${langHint}</div>
  <textarea id="content" placeholder="Escribe o pega el contenido de la regla aquí..."></textarea>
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
