import * as vscode from "vscode";

/**
 * Represents a rule item in the TreeView.
 * Extended to support source identification (global vs workspace).
 */
export interface ElsRuleItem extends vscode.TreeItem {
	resourceUri?: vscode.Uri;
	source?: "global" | "workspace" | "header";
	headerType?: "global" | "workspace";
}

/**
 * API for the Rules Provider to interact with externally.
 */
export interface ElsRulesProviderApi {
	refresh: () => void;
	getSelection: () => vscode.Uri[];
	setSelection: (uris: vscode.Uri[]) => void;
}

/**
 * Creates a TreeDataProvider that shows rules from both global and workspace sources.
 * @param globalRulesUri - URI to the global rules directory
 * @param workspaceRulesUri - URI to the workspace rules directory (reglas_llm)
 * @returns TreeDataProvider with ElsRulesProviderApi
 */
export function elsRulesProvider(
	globalRulesUri: vscode.Uri,
	workspaceRulesUri: vscode.Uri
): vscode.TreeDataProvider<ElsRuleItem> & ElsRulesProviderApi {
	const _onDidChangeTreeData = new vscode.EventEmitter<
		ElsRuleItem | undefined | null | void
	>();
	let lastSelection: vscode.Uri[] = [];

	const provider: vscode.TreeDataProvider<ElsRuleItem> & ElsRulesProviderApi = {
		get onDidChangeTreeData() {
			return _onDidChangeTreeData.event;
		},
		refresh() {
			_onDidChangeTreeData.fire();
		},
		getSelection() {
			return lastSelection;
		},
		setSelection(uris: vscode.Uri[]) {
			lastSelection = uris;
		},
		async getChildren(element?: ElsRuleItem): Promise<ElsRuleItem[]> {
			// If we have an element, return its children (rules under a header)
			if (element) {
				if (element.source === "header") {
					if (element.headerType === "global") {
						return jl_loadRulesFromDir(globalRulesUri, "global");
					} else if (element.headerType === "workspace") {
						return jl_loadRulesFromDir(workspaceRulesUri, "workspace");
					}
				}
				return [];
			}

			// Root level: return two header items
			const headers: ElsRuleItem[] = [];

			// Global rules header
			const globalHeader = new vscode.TreeItem(
				"📁 Reglas Globales",
				vscode.TreeItemCollapsibleState.Expanded
			) as ElsRuleItem;
			globalHeader.id = "header-global";
			globalHeader.contextValue = "rulesHeader";
			globalHeader.source = "header";
			globalHeader.headerType = "global";
			globalHeader.iconPath = new vscode.ThemeIcon("globe");
			globalHeader.tooltip = "Reglas que persisten entre proyectos";
			headers.push(globalHeader);

			// Workspace rules header
			const workspaceHeader = new vscode.TreeItem(
				"📁 Reglas del Proyecto",
				vscode.TreeItemCollapsibleState.Expanded
			) as ElsRuleItem;
			workspaceHeader.id = "header-workspace";
			workspaceHeader.contextValue = "rulesHeader";
			workspaceHeader.source = "header";
			workspaceHeader.headerType = "workspace";
			workspaceHeader.iconPath = new vscode.ThemeIcon("folder");
			workspaceHeader.tooltip = "Reglas específicas de este proyecto";
			headers.push(workspaceHeader);

			return headers;
		},
		getTreeItem(element: ElsRuleItem): vscode.TreeItem {
			return element;
		},
	};

	return provider;
}

/**
 * Loads rule items from a directory.
 * @param dirUri - URI to the directory
 * @param source - Source type (global or workspace)
 * @returns Array of ElsRuleItem objects
 */
async function jl_loadRulesFromDir(
	dirUri: vscode.Uri,
	source: "global" | "workspace"
): Promise<ElsRuleItem[]> {
	try {
		const entries = await vscode.workspace.fs.readDirectory(dirUri);
		return entries
			.filter(([name, type]) => type === vscode.FileType.File)
			.map(([name]) => jl_createItem(vscode.Uri.joinPath(dirUri, name), source));
	} catch (error) {
		console.error(`[Add Rules to LLM] Error reading rules from ${source}`, error);
		return [];
	}
}

/**
 * Creates a rule TreeItem.
 * @param uri - URI to the rule file
 * @param source - Source type (global or workspace)
 * @returns ElsRuleItem
 */
function jl_createItem(uri: vscode.Uri, source: "global" | "workspace"): ElsRuleItem {
	const item = new vscode.TreeItem(uri, vscode.TreeItemCollapsibleState.None);
	item.contextValue = "ruleItem";
	item.resourceUri = uri;
	item.description = source === "global" ? "🌐" : "📂";
	item.tooltip = `${uri.fsPath}\nFuente: ${source === "global" ? "Global" : "Proyecto"}`;
	item.command = {
		command: "vscode.open",
		title: "Abrir Regla",
		arguments: [uri],
	};

	const ruleItem = item as ElsRuleItem;
	ruleItem.source = source;
	return ruleItem;
}
