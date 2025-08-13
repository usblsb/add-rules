import * as vscode from "vscode";
import { promises as fs } from "fs";
import * as path from "path";
import { ElsRegistryEntry } from "../llms/registry";

// Canal de logs
const elsLogChannel = vscode.window.createOutputChannel("Add Rules to LLM");

export interface ElsInstallParams {
	rules: vscode.Uri[];
	entry: ElsRegistryEntry;
	destination: string;
	dryRun: boolean;
}

export async function elsInstall(params: ElsInstallParams): Promise<void> {
	const { rules, entry, destination, dryRun } = params;
	if (!destination || destination.trim().length === 0) {
		throw new TypeError("Destino vacío");
	}
	for (const ruleUri of rules) {
		const filename = path.basename(ruleUri.fsPath);
		const resolvedBase = expandWorkspace(expandEnv(expandHome(destination)));
		const destPath = await resolveFinalDestPath(resolvedBase, filename);
		elsLogChannel.appendLine(
			`[plan] ${entry.name}: ${ruleUri.fsPath} -> ${destPath} (method=${entry.install.method}, dryRun=${dryRun})`
		);
		switch (entry.install.method) {
			case "copy":
				await installCopy(ruleUri.fsPath, destPath, dryRun);
				break;
			case "append":
				await installAppend(ruleUri.fsPath, destPath, dryRun);
				break;
			case "merge":
				await installMerge(ruleUri.fsPath, destPath, dryRun);
				break;
			default:
				throw new Error(`Método no soportado: ${entry.install.method}`);
		}
		if (!dryRun) {
			elsLogChannel.appendLine(`[ok] ${entry.name}: ${destPath}`);
		}
	}
}

async function installCopy(
	src: string,
	dest: string,
	dryRun: boolean
): Promise<void> {
	if (dryRun) {
		return;
	}
	await fs.mkdir(path.dirname(dest), { recursive: true });
	try {
		await fs.copyFile(src, dest);
	} catch (err: any) {
		if (String(err?.code) === "ENOTSUP" || String(err?.code) === "EISDIR") {
			// Intentar escribir como archivo
			const data = await fs.readFile(src);
			await fs.writeFile(dest, data);
		} else {
			elsLogChannel.appendLine(
				`[error] copy ${src} -> ${dest}: ${err?.message || err}`
			);
			throw err;
		}
	}
}

async function installAppend(
	src: string,
	dest: string,
	dryRun: boolean
): Promise<void> {
	const content = await fs.readFile(src, "utf8");
	if (dryRun) {
		return;
	}
	await fs.mkdir(path.dirname(dest), { recursive: true });
	let prev = "";
	try {
		prev = await fs.readFile(dest, "utf8");
	} catch {
		prev = "";
	}
	const next = appendUnique(prev, content);
	await fs.writeFile(dest, next, "utf8");
}

async function installMerge(
	src: string,
	dest: string,
	dryRun: boolean
): Promise<void> {
	const content = await fs.readFile(src, "utf8");
	if (dryRun) {
		return;
	}
	await fs.mkdir(path.dirname(dest), { recursive: true });
	let prev = "";
	try {
		prev = await fs.readFile(dest, "utf8");
	} catch {
		prev = "";
	}
	const next = mergeContent(prev, content);
	await fs.writeFile(dest, next, "utf8");
}

function appendUnique(existing: string, addition: string): string {
	const set = new Set(existing.split("\n"));
	for (const line of addition.split("\n")) {
		if (!set.has(line)) {
			set.add(line);
		}
	}
	return Array.from(set).join("\n");
}

function mergeContent(existing: string, addition: string): string {
	try {
		const a = existing ? JSON.parse(existing) : {};
		const b = addition ? JSON.parse(addition) : {};
		const merged = deepMerge(a, b);
		return JSON.stringify(merged, null, 2);
	} catch {
		// Fallback: append único si no es JSON
		return appendUnique(existing, addition);
	}
}

function deepMerge(a: any, b: any): any {
	if (Array.isArray(a) && Array.isArray(b)) {
		const s = new Set([...a, ...b]);
		return Array.from(s);
	}
	if (isObject(a) && isObject(b)) {
		const out: Record<string, any> = { ...a };
		for (const [k, v] of Object.entries(b)) {
			out[k] = k in out ? deepMerge(out[k], v) : v;
		}
		return out;
	}
	return b;
}

function isObject(v: unknown): v is Record<string, unknown> {
	return typeof v === "object" && v !== null && !Array.isArray(v);
}

function expandHome(p: string): string {
	if (p.startsWith("~")) {
		return path.join(
			process.env.HOME || process.env.USERPROFILE || "",
			p.slice(1)
		);
	}
	return p;
}

function expandEnv(p: string): string {
	// Windows style %VAR% y POSIX $VAR
	let out = p.replace(/%([^%]+)%/g, (_, n) => process.env[String(n)] || "");
	out = out.replace(
		/\$([A-Za-z_][A-Za-z0-9_]*)/g,
		(_, n) => process.env[String(n)] || ""
	);
	return out;
}

function expandWorkspace(p: string): string {
	const ws = (vscode.workspace.workspaceFolders || [])[0]?.uri.fsPath || "";
	return p.replace(/\$\{workspaceFolder\}/g, ws);
}

async function resolveFinalDestPath(
	base: string,
	filename: string
): Promise<string> {
	try {
		const stat = await fs.stat(base);
		if (stat.isDirectory()) {
			return path.join(base, filename);
		}
		return base; // ya es archivo
	} catch {
		// no existe: si termina con separador, tratar como carpeta
		const looksLikeDir = base.endsWith("/") || base.endsWith("\\");
		return looksLikeDir ? path.join(base, filename) : base;
	}
}
