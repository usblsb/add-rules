import * as vscode from "vscode";
import {
	elsRulesProvider,
	ElsRuleItem,
	ElsRulesProviderApi,
} from "./tree/RulesProvider";
import { elsRegisterAddToLLMCommand } from "./commands/addToLLM";
import { elsRegisterLLMAdminCommands } from "./commands/admin/llmManage";
import { elsRegisterRuleAdminCommands } from "./commands/admin/rulesManage";
import { elsRegisterSyncCommands } from "./commands/admin/sync";
import { elsRegisterGenerateWorkspaceLLMs } from "./commands/admin/generateWorkspaceLLMs";
import { jl_ensureGlobalRulesDirectory } from "./rules/rulesRegistry";

export async function activate(
	context: vscode.ExtensionContext
): Promise<void> {
	const workspaceFolders = vscode.workspace.workspaceFolders;
	if (!workspaceFolders || workspaceFolders.length === 0) {
		vscode.window.showWarningMessage("No hay workspace abierto.");
		return;
	}

	// Folder `reglas_llm` en el root del primer workspace
	const rulesFolderUri = vscode.Uri.joinPath(
		workspaceFolders[0].uri,
		"reglas_llm"
	);

	// Crear carpeta reglas_llm si no existe
	try {
		await vscode.workspace.fs.stat(rulesFolderUri);
	} catch {
		// No existe, crearla con README explicativo
		try {
			await vscode.workspace.fs.createDirectory(rulesFolderUri);
			const readmeUri = vscode.Uri.joinPath(rulesFolderUri, "README.md");
			const readmeContent = `# Reglas del Proyecto

Coloca aquí tus reglas específicas para este proyecto.

## Uso

1. Crea archivos \`.md\`, \`.json\` o \`.txt\` con tus reglas
2. Click derecho sobre el archivo → **Add Rules: Aplicar a LLM**
3. Selecciona el LLM destino (Cursor, Roo, Cline, etc.)

## Notas

- Las reglas de esta carpeta solo aplican a este proyecto
- Para reglas que persistan entre proyectos, usa **Reglas Globales**
`;
			await vscode.workspace.fs.writeFile(readmeUri, Buffer.from(readmeContent, "utf8"));
		} catch (error) {
			console.error("[Add Rules to LLM] Error creando carpeta reglas_llm", error);
		}
	}

	// Asegurar archivo llms.json en el global storage de la extensión
	try {
		await elsEnsureGlobalLLMsJson(context);
	} catch (error) {
		console.error("[Add Rules to LLM] Error creando llms.json global", error);
	}

	// Asegurar directorio de reglas globales
	try {
		await jl_ensureGlobalRulesDirectory(context);
	} catch (error) {
		console.error("[Add Rules to LLM] Error creando directorio de reglas globales", error);
	}

	// Registrar TreeView con ambas fuentes de reglas
	const globalRulesUri = vscode.Uri.joinPath(context.globalStorageUri, "rules");
	const provider = elsRulesProvider(globalRulesUri, rulesFolderUri);
	const treeView = vscode.window.createTreeView<ElsRuleItem>(
		"add-rules-reglasLLMView",
		{ treeDataProvider: provider, showCollapseAll: true }
	);
	context.subscriptions.push(treeView);

	treeView.onDidChangeSelection((e) => {
		const uris = e.selection
			.map((i) => i.resourceUri)
			.filter((uri): uri is vscode.Uri => uri !== undefined);
		(provider as ElsRulesProviderApi).setSelection(uris);
	});

	// Watcher para reglas del workspace
	const workspaceWatcher = vscode.workspace.createFileSystemWatcher(
		new vscode.RelativePattern(rulesFolderUri, "**/*")
	);
	workspaceWatcher.onDidCreate(() => provider.refresh());
	workspaceWatcher.onDidDelete(() => provider.refresh());
	workspaceWatcher.onDidChange(() => provider.refresh());
	context.subscriptions.push(workspaceWatcher);

	// Watcher para reglas globales
	const globalWatcher = vscode.workspace.createFileSystemWatcher(
		new vscode.RelativePattern(globalRulesUri, "**/*")
	);
	globalWatcher.onDidCreate(() => provider.refresh());
	globalWatcher.onDidDelete(() => provider.refresh());
	globalWatcher.onDidChange(() => provider.refresh());
	context.subscriptions.push(globalWatcher);

	// Registrar comandos pasando globalStorageUri
	context.subscriptions.push(
		elsRegisterAddToLLMCommand(provider, context.globalStorageUri)
	);
	context.subscriptions.push(
		...elsRegisterLLMAdminCommands(context.globalStorageUri)
	);
	context.subscriptions.push(...elsRegisterRuleAdminCommands(rulesFolderUri, context.globalStorageUri));
	context.subscriptions.push(...elsRegisterSyncCommands(context.globalStorageUri));
	context.subscriptions.push(elsRegisterGenerateWorkspaceLLMs());
}

export function deactivate(): void {
	/* noop */
}

// Nota: ya no sincronizamos con Settings; la verdad está en globalStorageUri/llms.json

async function elsEnsureGlobalLLMsJson(
	context: vscode.ExtensionContext
): Promise<void> {
	const target = vscode.Uri.joinPath(context.globalStorageUri, "llms.json");
	try {
		await vscode.workspace.fs.stat(target);
		return; // ya existe
	} catch { }
	try {
		await vscode.workspace.fs.createDirectory(context.globalStorageUri);
	} catch { }
	const defaults = vscode.Uri.joinPath(
		context.extensionUri,
		"data",
		"default-llms.json"
	);
	try {
		// Escribir plantilla con ${workspaceFolder} como base
		const template = {
			llms: [
				{
					id: "vscode",
					name: "Visual Studio Code",
					kind: "vscode-clone",
					platforms: [currentPlatform()],
					destinations: mapAllOS("${workspaceFolder}/"),
					install: { method: "copy" },
				},
				{
					id: "cursor",
					name: "Cursor",
					kind: "vscode-clone",
					platforms: [currentPlatform()],
					destinations: mapAllOS("${workspaceFolder}/.cursor/rules/"),
					install: { method: "copy" },
				},
				{
					id: "roo",
					name: "Roo Code",
					kind: "vscode-clone",
					platforms: [currentPlatform()],
					destinations: mapAllOS("${workspaceFolder}/.roo/"),
					install: { method: "copy" },
				},
				{
					id: "trae",
					name: "Trae",
					kind: "desktop",
					platforms: [currentPlatform()],
					destinations: mapAllOS("${workspaceFolder}/.trae/rules"),
					install: { method: "copy" },
				},
				{
					id: "kilocode",
					name: "KiloCode",
					kind: "desktop",
					platforms: [currentPlatform()],
					destinations: mapAllOS("${workspaceFolder}/.kilocode/rules/"),
					install: { method: "copy" },
				},
				{
					id: "cline",
					name: "Cline",
					kind: "desktop",
					platforms: [currentPlatform()],
					destinations: mapAllOS("${workspaceFolder}/"),
					install: { method: "merge" },
				},
			],
		};
		await vscode.workspace.fs.writeFile(
			target,
			Buffer.from(JSON.stringify(template, null, 2))
		);
	} catch {
		// sin defaults, crear archivo vacío válido
		const empty = Buffer.from(JSON.stringify({ llms: [] }, null, 2));
		await vscode.workspace.fs.writeFile(target, empty);
	}
}

function currentPlatform(): "macos" | "windows" | "linux" {
	return process.platform === "darwin"
		? "macos"
		: process.platform === "win32"
			? "windows"
			: "linux";
}

function mapAllOS(pathStr: string): {
	macos: string;
	windows: string;
	linux: string;
} {
	return { macos: pathStr, windows: pathStr, linux: pathStr };
}
