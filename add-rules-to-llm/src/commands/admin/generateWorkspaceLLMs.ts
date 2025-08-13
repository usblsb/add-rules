import * as vscode from "vscode";

export function elsRegisterGenerateWorkspaceLLMs(): vscode.Disposable {
	return vscode.commands.registerCommand("add-rules.generateWorkspaceLLMs", async () => {
		const folders = vscode.workspace.workspaceFolders || [];
		if (folders.length === 0) { vscode.window.showWarningMessage("Abre un workspace."); return; }
		let root = folders[0].uri;
		if (folders.length > 1) {
			const pick = await vscode.window.showQuickPick(folders.map(f => ({ label: f.name, description: f.uri.fsPath, target: f.uri })), { placeHolder: "Selecciona la carpeta raíz" });
			if (!pick) { return; }
			root = pick.target as vscode.Uri;
		}

		const defaults = buildLLMsTemplateForWorkspace();
		const vscodeDir = vscode.Uri.joinPath(root, ".vscode");
		const target = vscode.Uri.joinPath(vscodeDir, "llms.json");
		try { await vscode.workspace.fs.createDirectory(vscodeDir); } catch {}
		await vscode.workspace.fs.writeFile(target, Buffer.from(JSON.stringify({ llms: defaults }, null, 2)));
		vscode.window.showInformationMessage(`Generado .vscode/llms.json con ${defaults.length} LLM(s).`);
	});
}

function buildLLMsTemplateForWorkspace() {
	const base = '${workspaceFolder}';
	const homeCursor = `${base}/.cursor/rules/`;
	const homeTrae = `${base}/.trae/rules`;
	const homeRoo = `${base}/.roo/`;
	const homeKilo = `${base}/.kilocode/rules/`;
	const homeVS = `${base}/`;
	return [
		{ id: "vscode", name: "Visual Studio Code", kind: "vscode-clone", platforms: [platform()], destinations: mapAllOS(homeVS), install: { method: "copy" } },
		{ id: "cursor", name: "Cursor", kind: "vscode-clone", platforms: [platform()], destinations: mapAllOS(homeCursor), install: { method: "copy" } },
		{ id: "roo", name: "Roo Code", kind: "vscode-clone", platforms: [platform()], destinations: mapAllOS(homeRoo), install: { method: "copy" } },
		{ id: "trae", name: "Trae", kind: "desktop", platforms: [platform()], destinations: mapAllOS(homeTrae), install: { method: "copy" } },
		{ id: "kilocode", name: "KiloCode", kind: "desktop", platforms: [platform()], destinations: mapAllOS(homeKilo), install: { method: "copy" } },
		{ id: "cline", name: "Cline", kind: "desktop", platforms: [platform()], destinations: mapAllOS(homeVS), install: { method: "merge" } }
	];
}

function platform(): "macos" | "windows" | "linux" {
	return process.platform === "darwin" ? "macos" : process.platform === "win32" ? "windows" : "linux";
}

function mapAllOS(path: string) {
	return { macos: path, windows: path, linux: path } as const;
}
