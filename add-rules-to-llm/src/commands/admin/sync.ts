import * as vscode from "vscode";

// Mantener comandos, pero operando únicamente sobre .vscode/llms.json
export function elsRegisterSyncCommands(
	globalStorageUri: vscode.Uri
): vscode.Disposable[] {
	const fromJSON = vscode.commands.registerCommand(
		"add-rules.syncFromJSON",
		async () => {
			const file = vscode.Uri.joinPath(globalStorageUri, "llms.json");
			try {
				const data = await vscode.workspace.fs.readFile(file);
				const json = JSON.parse(Buffer.from(data).toString("utf8"));
				const llms = Array.isArray(json?.llms) ? json.llms : [];
				vscode.window.showInformationMessage(
					`Cargados ${llms.length} LLM(s) desde el almacenamiento global.`
				);
			} catch {
				vscode.window.showErrorMessage("No se pudo leer llms.json global");
			}
		}
	);

	const toJSON = vscode.commands.registerCommand(
		"add-rules.syncToJSON",
		async () => {
			const file = vscode.Uri.joinPath(globalStorageUri, "llms.json");
			try {
				await vscode.workspace.fs.stat(file);
			} catch {
				await vscode.workspace.fs.writeFile(
					file,
					Buffer.from(JSON.stringify({ llms: [] }, null, 2))
				);
			}
			vscode.window.showInformationMessage(
				"llms.json global ya es la fuente de verdad. No se exporta desde Settings."
			);
		}
	);

	return [fromJSON, toJSON];
}
