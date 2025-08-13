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

export async function activate(
	context: vscode.ExtensionContext
): Promise<void> {
	const workspaceFolders = vscode.workspace.workspaceFolders;
	if (!workspaceFolders || workspaceFolders.length === 0) {
		vscode.window.showWarningMessage("No hay workspace abierto.");
		return;
	}

	// Crear/validar carpeta `reglas_llm` en el root del primer workspace
	const rulesFolderUri = vscode.Uri.joinPath(
		workspaceFolders[0].uri,
		"reglas_llm"
	);
	let createdOrExists = false;
	try {
		createdOrExists = await ensureRulesFolder(rulesFolderUri);
	} catch (error) {
		console.error("[Add Rules to LLM] Error creando carpeta reglas_llm", error);
		vscode.window.showErrorMessage(
			"No se pudo crear/validar la carpeta reglas_llm. Revisa permisos."
		);
		return;
	}

	// Si la carpeta está vacía, copiar reglas por defecto desde el paquete
	try {
		await elsCopyDefaultRulesIfEmpty(context, rulesFolderUri);
	} catch (error) {
		console.error(
			"[Add Rules to LLM] Error copiando reglas por defecto",
			error
		);
		// No bloquear la activación si falla copiar ejemplos
	}

	// Crear archivo .vscode/llms.json del proyecto si no existe
	try {
		await elsEnsureWorkspaceLLMsJson(context, workspaceFolders[0].uri);
	} catch (error) {
		console.error("[Add Rules to LLM] Error creando .vscode/llms.json", error);
	}

	// Registrar TreeView
	const provider = elsRulesProvider(rulesFolderUri);
	const treeView = vscode.window.createTreeView<ElsRuleItem>(
		"add-rules-reglasLLMView",
		{ treeDataProvider: provider, showCollapseAll: true }
	);
	context.subscriptions.push(treeView);

	treeView.onDidChangeSelection((e) => {
		const uris = e.selection.map((i) => i.resourceUri);
		(provider as ElsRulesProviderApi).setSelection(uris);
	});

	// Watcher para refrescar la vista
	const watcher = vscode.workspace.createFileSystemWatcher(
		new vscode.RelativePattern(rulesFolderUri, "**/*")
	);
	watcher.onDidCreate(() => provider.refresh());
	watcher.onDidDelete(() => provider.refresh());
	watcher.onDidChange(() => provider.refresh());
	context.subscriptions.push(watcher);

	// Registrar comando principal
	context.subscriptions.push(elsRegisterAddToLLMCommand(provider));
	context.subscriptions.push(...elsRegisterLLMAdminCommands());
	context.subscriptions.push(...elsRegisterRuleAdminCommands(rulesFolderUri));
	context.subscriptions.push(...elsRegisterSyncCommands());
	context.subscriptions.push(elsRegisterGenerateWorkspaceLLMs());
}

export function deactivate(): void {
	/* noop */
}

// Nota: ya no sincronizamos con Settings; la verdad está en .vscode/llms.json

async function elsEnsureWorkspaceLLMsJson(
	context: vscode.ExtensionContext,
	wsUri: vscode.Uri
): Promise<void> {
	const vscodeDir = vscode.Uri.joinPath(wsUri, ".vscode");
	const target = vscode.Uri.joinPath(vscodeDir, "llms.json");
	try {
		await vscode.workspace.fs.stat(target);
		return; // ya existe
	} catch {}
	try {
		await vscode.workspace.fs.createDirectory(vscodeDir);
	} catch {}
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

async function ensureRulesFolder(rulesFolderUri: vscode.Uri): Promise<boolean> {
	try {
		await vscode.workspace.fs.stat(rulesFolderUri);
		return true; // existe
	} catch {
		await vscode.workspace.fs.createDirectory(rulesFolderUri);
		return true; // creada
	}
}

async function elsCopyDefaultRulesIfEmpty(
	context: vscode.ExtensionContext,
	rulesFolderUri: vscode.Uri
): Promise<void> {
	const entries = await vscode.workspace.fs.readDirectory(rulesFolderUri);
	const hasFiles = entries.some(([_, t]) => t === vscode.FileType.File);
	if (hasFiles) {
		return;
	}

	const defaultsDir = vscode.Uri.joinPath(
		context.extensionUri,
		"data",
		"default-rules"
	);
	let defaultEntries: [string, vscode.FileType][] = [];
	try {
		defaultEntries = await vscode.workspace.fs.readDirectory(defaultsDir);
	} catch {
		return; // no hay reglas por defecto empaquetadas
	}

	for (const [name, type] of defaultEntries) {
		if (type !== vscode.FileType.File) {
			continue;
		}
		const src = vscode.Uri.joinPath(defaultsDir, name);
		const dest = vscode.Uri.joinPath(rulesFolderUri, name);
		try {
			const data = await vscode.workspace.fs.readFile(src);
			await vscode.workspace.fs.writeFile(dest, data);
		} catch (error) {
			console.warn(
				`[Add Rules to LLM] No se pudo copiar regla por defecto ${name}`,
				error
			);
		}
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
