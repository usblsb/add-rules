import * as vscode from "vscode";

export interface ElsRuleItem extends vscode.TreeItem {
	resourceUri: vscode.Uri;
}

export interface ElsRulesProviderApi {
	refresh: () => void;
	getSelection: () => vscode.Uri[];
	setSelection: (uris: vscode.Uri[]) => void;
}

export function elsRulesProvider(
	rootUri: vscode.Uri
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
			if (element) {
				return [];
			}
			try {
				const entries = await vscode.workspace.fs.readDirectory(rootUri);
				return entries
					.filter(([name, type]) => type === vscode.FileType.File)
					.map(([name]) => createItem(vscode.Uri.joinPath(rootUri, name)));
			} catch (error) {
				console.error("[Add Rules to LLM] Error leyendo reglas_llm", error);
				return [];
			}
		},
		getTreeItem(element: ElsRuleItem): vscode.TreeItem {
			return element;
		},
	};

	return provider;
}

function createItem(uri: vscode.Uri): ElsRuleItem {
	const item = new vscode.TreeItem(uri, vscode.TreeItemCollapsibleState.None);
	item.contextValue = "ruleItem";
	item.resourceUri = uri;
	item.description = uri.path.split("/").pop() || "";
	return item as ElsRuleItem;
}
