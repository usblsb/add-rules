import * as vscode from "vscode";
import { ElsRulesProviderApi } from "../tree/RulesProvider";
import {
	elsLoadRegistry,
	ElsRegistryEntry,
	elsResolveDestinationsForOS,
} from "../llms/registry";
import { elsInstall } from "../installers/install";
import * as path from "path";

export function elsRegisterAddToLLMCommand(
	provider: vscode.TreeDataProvider<any> & ElsRulesProviderApi,
	globalStorageUri: vscode.Uri
): vscode.Disposable {
	return vscode.commands.registerCommand(
		"add-rules.addToLLM",
		async (uri?: unknown, uris?: unknown[]) => {
			const rules = collectRules(provider, uri, uris);
			if (rules.length === 0) {
				vscode.window.showInformationMessage(
					"Selecciona uno o más archivos de reglas en la vista reglas_llm."
				);
				return;
			}

			const registry = await elsLoadRegistry(globalStorageUri);
			if (registry.length === 0) {
				vscode.window.showWarningMessage(
					"No hay LLMs/apps configuradas. Usa 'Add new LLM'."
				);
				return;
			}

			// Añadir destino especial: Directorio de Reglas (reglas_llm del proyecto)
			const rulesDirEntry: ElsRegistryEntry = {
				id: "rules-dir",
				name: "Directorio de Reglas",
				kind: "desktop",
				platforms: [currentPlatform()],
				destinations: mapAllOS("${workspaceFolder}/reglas_llm/"),
				install: { method: "copy" },
			};
			const withRulesDir = [rulesDirEntry, ...registry];

			const pick = await vscode.window.showQuickPick(
				withRulesDir.map((r) => ({
					label: r.name,
					description: r.id,
					detail: r.kind,
					target: r,
				})),
				{ canPickMany: true, placeHolder: "Selecciona LLMs/apps destino" }
			);
			if (!pick || pick.length === 0) {
				return;
			}

			const config = vscode.workspace.getConfiguration("add-rules");
			const dryRunDefault = Boolean(config.get("dryRunDefault"));
			const confirm = await vscode.window.showInformationMessage(
				`Aplicar ${rules.length} archivo(s) de reglas a ${pick.length} destino(s). Continuar?`,
				{
					modal: true,
					detail: dryRunDefault
						? "Se ejecutará en modo dry-run por defecto."
						: undefined,
				},
				"Sí",
				"No"
			);
			if (confirm !== "Sí") {
				return;
			}

			const dryRun = dryRunDefault;
			for (const p of pick) {
				const entry = p.target as ElsRegistryEntry;
				const dest = elsResolveDestinationsForOS(entry);
				if (!dest) {
					vscode.window.showWarningMessage(
						`Destino no definido para OS en ${entry.name}`
					);
					continue;
				}
				try {
					await elsInstall({ rules, entry, destination: dest, dryRun });
					vscode.window.showInformationMessage(`[OK] ${entry.name}`);
				} catch (error) {
					console.error("[Add Rules to LLM] Falla instalación", error);
					vscode.window.showErrorMessage(
						`[ERROR] ${entry.name}: ${(error as Error).message}`
					);
				}
			}
		}
	);
}

function collectRules(
	provider: ElsRulesProviderApi,
	uri?: unknown,
	uris?: unknown[]
): vscode.Uri[] {
	const normalize = (x: unknown): vscode.Uri | undefined => {
		if (!x) {
			return undefined;
		}
		if (x instanceof vscode.Uri) {
			return x;
		}
		const maybe = x as { resourceUri?: vscode.Uri };
		if (maybe && maybe.resourceUri instanceof vscode.Uri) {
			return maybe.resourceUri;
		}
		return undefined;
	};

	if (Array.isArray(uris) && uris.length > 0) {
		const list = uris.map(normalize).filter((u): u is vscode.Uri => !!u);
		if (list.length > 0) {
			return list;
		}
	}
	const single = normalize(uri);
	if (single) {
		return [single];
	}
	return provider.getSelection();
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
