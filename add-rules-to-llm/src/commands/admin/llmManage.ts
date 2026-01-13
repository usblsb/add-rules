import * as vscode from "vscode";
import * as path from "path";
import {
	ElsRegistryEntry,
	elsLoadRegistry,
	elsDefaultDestination,
} from "../../llms/registry";

export function elsRegisterLLMAdminCommands(
	globalStorageUri: vscode.Uri
): vscode.Disposable[] {
	const add = vscode.commands.registerCommand("add-rules.addLLM", async () => {
		const id = await vscode.window.showInputBox({
			prompt: "ID del LLM",
			validateInput: (v) => (v ? undefined : "Requerido"),
		});
		if (!id) {
			return;
		}
		const name = await vscode.window.showInputBox({ prompt: "Nombre visible" });
		if (!name) {
			return;
		}
		const methodItems: vscode.QuickPickItem[] = [
			{ label: "COPY", detail: "Copia el archivo tal cual al destino." },
			{ label: "MERGE", detail: "Fusiona contenido si es JSON." },
			{ label: "APPEND", detail: "Añade el contenido al final del archivo." },
		];
		const pickedMethod = await vscode.window.showQuickPick(methodItems, {
			placeHolder: "install.method",
		});
		if (!pickedMethod) {
			return;
		}
		const method = pickedMethod.label.toLowerCase();
		const suggested = elsDefaultDestination(id, name);
		const destInput = await vscode.window.showInputBox({
			prompt: "Destino para este OS (ruta)",
			placeHolder: `${suggested} (Enter = root del workspace)`,
		});
		const wsRoot = vscode.workspace.workspaceFolders?.[0]?.uri.fsPath;
		const dest = normalizeDestinationForWorkspace(destInput, wsRoot);

		const platform =
			process.platform === "darwin"
				? "macos"
				: process.platform === "win32"
				? "windows"
				: "linux";
		const entry: ElsRegistryEntry = {
			id,
			name,
			kind: "desktop",
			platforms: [platform],
			destinations: { [platform]: dest },
			install: { method: method as any },
		};
		await upsertEntry(entry, globalStorageUri);
		vscode.window.showInformationMessage(`LLM añadido: ${name}`);
	});

	const remove = vscode.commands.registerCommand(
		"add-rules.removeLLM",
		async () => {
			const list = await elsLoadRegistry(globalStorageUri);
			if (list.length === 0) {
				vscode.window.showInformationMessage("No hay LLMs configurados.");
				return;
			}
			const pick = await vscode.window.showQuickPick(
				list.map((l) => ({ label: l.name, description: l.id })),
				{ placeHolder: "Selecciona LLM a eliminar" }
			);
			if (!pick) {
				return;
			}
			await removeEntry(pick.description!, globalStorageUri);
			vscode.window.showInformationMessage(`LLM eliminado: ${pick.label}`);
		}
	);

	return [add, remove];
}

function normalizeDestinationForWorkspace(
	input: string | undefined,
	wsRoot: string | undefined
): string {
	const workspaceFolderVar = "${workspaceFolder}";
	if (!wsRoot) {
		// Sin workspace: si no hay input, devolver "."; si hay, devolver tal cual
		return input && input.trim().length > 0 ? input.trim() : ".";
	}
	// Enter: usar ${workspaceFolder}/
	if (!input || input.trim().length === 0) {
		return `${workspaceFolderVar}/`;
	}
	const raw = input.trim();
	// Si ya usa ${workspaceFolder}, respetar
	if (raw.includes(workspaceFolderVar)) {
		return raw;
	}
	// Manejo de absolutos:
	// - Mantener ~/, %USERPROFILE% y rutas Windows absolutas.
	// - Convertir rutas absolutas de raíz ("/...") a ${workspaceFolder}/... para evitar EROFS.
	const isHomeUnix = raw.startsWith("~/");
	const isAbsRootUnix = raw.startsWith("/");
	const isWindowsAbs =
		/^(?:[a-zA-Z]:\\|\\\\)/.test(raw) || raw.startsWith("%USERPROFILE%");
	if (isHomeUnix || isWindowsAbs) {
		return raw;
	}
	if (isAbsRootUnix) {
		const trimmed = raw.replace(/^\/+/, "");
		const withSlashAbs =
			trimmed.endsWith("/") || trimmed.endsWith("\\") ? trimmed : `${trimmed}/`;
		return `${workspaceFolderVar}/${withSlashAbs}`.replace(/\\/g, "/");
	}
	// Relativa: convertir a ${workspaceFolder}/<rel>/
	const withSlash = raw.endsWith("/") || raw.endsWith("\\") ? raw : `${raw}/`;
	return `${workspaceFolderVar}/${withSlash}`.replace(/\\/g, "/");
}

async function upsertEntry(
	entry: ElsRegistryEntry,
	globalStorageUri: vscode.Uri
): Promise<void> {
	const list = await readGlobalLLMs(globalStorageUri);
	const filtered = list.filter((e) => e.id !== entry.id);
	filtered.push(entry);
	await writeGlobalLLMs(filtered, globalStorageUri);
}

async function removeEntry(
	id: string,
	globalStorageUri: vscode.Uri
): Promise<void> {
	const list = await readGlobalLLMs(globalStorageUri);
	const filtered = list.filter((e) => e.id !== id);
	await writeGlobalLLMs(filtered, globalStorageUri);
}

async function readGlobalLLMs(
	globalStorageUri: vscode.Uri
): Promise<ElsRegistryEntry[]> {
	try {
		const file = vscode.Uri.joinPath(globalStorageUri, "llms.json");
		try {
			await vscode.workspace.fs.stat(file);
		} catch {
			await vscode.workspace.fs.createDirectory(globalStorageUri);
			await vscode.workspace.fs.writeFile(
				file,
				Buffer.from(JSON.stringify({ llms: [] }, null, 2))
			);
		}
		const data = await vscode.workspace.fs.readFile(file);
		const json = JSON.parse(Buffer.from(data).toString("utf8"));
		const list = Array.isArray(json?.llms) ? json.llms : [];
		return list as ElsRegistryEntry[];
	} catch {
		return [];
	}
}

async function writeGlobalLLMs(
	list: ElsRegistryEntry[],
	globalStorageUri: vscode.Uri
): Promise<void> {
	const file = vscode.Uri.joinPath(globalStorageUri, "llms.json");
	await vscode.workspace.fs.writeFile(
		file,
		Buffer.from(JSON.stringify({ llms: list }, null, 2))
	);
}
