import * as vscode from "vscode";
import * as path from "path";

export interface ElsInstallConfig {
	method: "copy" | "merge" | "append";
	target?: string;
	postInstall?: string;
}
export interface ElsRegistryEntry {
	id: string;
	name: string;
	kind: "vscode-clone" | "desktop" | "web";
	platforms: Array<"macos" | "windows" | "linux">;
	destinations?: { macos?: string; windows?: string; linux?: string };
	install: ElsInstallConfig;
	conflicts?: string[];
}

export async function elsLoadRegistry(): Promise<ElsRegistryEntry[]> {
  const fileEntries = await readWorkspaceLLMsFile();
  if (fileEntries.length > 0) { return fileEntries; }
  // Fallback mínimo: sin entradas
  return [];
}

export function elsResolveDestinationsForOS(
	entry: ElsRegistryEntry
): string | undefined {
	const platform =
		process.platform === "darwin"
			? "macos"
			: process.platform === "win32"
			? "windows"
			: "linux";
	return (
		entry.destinations?.[platform] ||
		elsDefaultDestination(entry.id, entry.name)
	);
}

function elsIsValidEntry(value: unknown): boolean {
	if (!value || typeof value !== "object") {
		return false;
	}
	const v = value as Record<string, unknown>;
	const has = (k: string, t: string) => k in v && typeof v[k] === t;
	if (
		!has("id", "string") ||
		!has("name", "string") ||
		!has("kind", "string") ||
		!Array.isArray(v["platforms"]) ||
		typeof v["install"] !== "object"
	) {
		return false;
	}
	return true;
}

export function elsDefaultDestination(id?: string, name?: string): string {
	const key = (id || name || "").toLowerCase();
	if (key.includes("roo")) {
		return "~/.roo/";
	}
	if (key.includes("cline")) {
		return "~/";
	}
	if (key.includes("cursor")) {
		return "~/.cursor/rules/";
	}
	if (key.includes("trae")) {
		return "~/.trae/rules";
	}
	if (key.includes("vscode") || key === "code") {
		return "~/";
	}
	if (key.includes("kilo")) {
		return "~/.kilocode/rules/";
	}
	return "~/rules/";
}

async function readWorkspaceLLMsFile(): Promise<ElsRegistryEntry[]> {
  try {
    const ws = vscode.workspace.workspaceFolders?.[0];
    if (!ws) { return []; }
    const file = vscode.Uri.joinPath(ws.uri, ".vscode", "llms.json");
    const data = await vscode.workspace.fs.readFile(file);
    const json = JSON.parse(Buffer.from(data).toString("utf8"));
    const list = Array.isArray(json?.llms) ? json.llms : [];
    return list.filter(elsIsValidEntry) as ElsRegistryEntry[];
  } catch {
    return [];
  }
}
