import * as vscode from "vscode";
import * as path from "path";

/**
 * Represents a rule entry in the registry.
 * Rules can be stored globally or per-workspace.
 */
export interface RuleEntry {
    id: string;
    name: string;
    path: string;
    source: "global" | "workspace";
    content?: string;
}

/**
 * Loads all global rules from the extension's global storage.
 * @param globalStorageUri - URI to the extension's global storage directory
 * @returns Array of RuleEntry objects from global storage
 */
export async function jl_loadGlobalRules(
    globalStorageUri: vscode.Uri
): Promise<RuleEntry[]> {
    const rulesDir = vscode.Uri.joinPath(globalStorageUri, "rules");
    return jl_loadRulesFromDirectory(rulesDir, "global");
}

/**
 * Loads all workspace rules from the reglas_llm folder.
 * @param workspaceUri - URI to the workspace root
 * @returns Array of RuleEntry objects from workspace
 */
export async function jl_loadWorkspaceRules(
    workspaceUri: vscode.Uri
): Promise<RuleEntry[]> {
    const rulesDir = vscode.Uri.joinPath(workspaceUri, "reglas_llm");
    return jl_loadRulesFromDirectory(rulesDir, "workspace");
}

/**
 * Loads rules from a specific directory.
 * @param dirUri - URI to the directory containing rules
 * @param source - Source type (global or workspace)
 * @returns Array of RuleEntry objects
 */
async function jl_loadRulesFromDirectory(
    dirUri: vscode.Uri,
    source: "global" | "workspace"
): Promise<RuleEntry[]> {
    try {
        const entries = await vscode.workspace.fs.readDirectory(dirUri);
        const rules: RuleEntry[] = [];

        for (const [name, type] of entries) {
            if (type === vscode.FileType.File) {
                const filePath = vscode.Uri.joinPath(dirUri, name);
                rules.push({
                    id: `${source}-${name}`,
                    name: name,
                    path: filePath.fsPath,
                    source: source,
                });
            }
        }

        return rules;
    } catch {
        // Directory doesn't exist or can't be read
        return [];
    }
}

/**
 * Saves a rule to the specified location.
 * @param globalStorageUri - URI to the extension's global storage
 * @param name - Name of the rule file
 * @param content - Content of the rule
 * @param source - Where to save (global or workspace)
 * @param workspaceUri - Optional workspace URI for workspace rules
 */
export async function jl_saveRule(
    globalStorageUri: vscode.Uri,
    name: string,
    content: string,
    source: "global" | "workspace",
    workspaceUri?: vscode.Uri
): Promise<void> {
    let targetDir: vscode.Uri;

    if (source === "global") {
        targetDir = vscode.Uri.joinPath(globalStorageUri, "rules");
    } else {
        if (!workspaceUri) {
            throw new Error("Workspace URI required for workspace rules");
        }
        targetDir = vscode.Uri.joinPath(workspaceUri, "reglas_llm");
    }

    // Ensure directory exists
    try {
        await vscode.workspace.fs.createDirectory(targetDir);
    } catch {
        // Directory may already exist
    }

    const targetFile = vscode.Uri.joinPath(targetDir, name);
    await vscode.workspace.fs.writeFile(
        targetFile,
        Buffer.from(content, "utf8")
    );
}

/**
 * Deletes a rule from storage.
 * @param rule - The RuleEntry to delete
 */
export async function jl_deleteRule(rule: RuleEntry): Promise<void> {
    const fileUri = vscode.Uri.file(rule.path);
    await vscode.workspace.fs.delete(fileUri);
}

/**
 * Reads the content of a rule file.
 * @param rule - The RuleEntry to read
 * @returns The content of the rule file
 */
export async function jl_readRuleContent(rule: RuleEntry): Promise<string> {
    const fileUri = vscode.Uri.file(rule.path);
    const data = await vscode.workspace.fs.readFile(fileUri);
    return Buffer.from(data).toString("utf8");
}

/**
 * Ensures the global rules directory exists and contains default rules.
 * @param context - Extension context
 */
export async function jl_ensureGlobalRulesDirectory(
    context: vscode.ExtensionContext
): Promise<void> {
    const rulesDir = vscode.Uri.joinPath(context.globalStorageUri, "rules");

    // Create directory if it doesn't exist
    try {
        await vscode.workspace.fs.createDirectory(rulesDir);
    } catch {
        // Directory may already exist
    }

    // Check if rules directory is empty
    let isEmpty = true;
    try {
        const entries = await vscode.workspace.fs.readDirectory(rulesDir);
        isEmpty = entries.length === 0;
    } catch {
        isEmpty = true;
    }

    // Copy default rules if directory is empty
    if (isEmpty) {
        const defaultRulesDir = vscode.Uri.joinPath(
            context.extensionUri,
            "data",
            "default-rules"
        );

        try {
            const defaults = await vscode.workspace.fs.readDirectory(defaultRulesDir);
            for (const [name, type] of defaults) {
                if (type === vscode.FileType.File) {
                    const src = vscode.Uri.joinPath(defaultRulesDir, name);
                    const dst = vscode.Uri.joinPath(rulesDir, name);
                    const content = await vscode.workspace.fs.readFile(src);
                    await vscode.workspace.fs.writeFile(dst, content);
                }
            }
        } catch (error) {
            console.error("[Add Rules to LLM] Error copying default rules", error);
        }
    }
}

/**
 * Gets all rules from both global and workspace sources.
 * @param globalStorageUri - URI to global storage
 * @param workspaceUri - URI to workspace root
 * @returns Combined array of all rules
 */
export async function jl_getAllRules(
    globalStorageUri: vscode.Uri,
    workspaceUri?: vscode.Uri
): Promise<RuleEntry[]> {
    const globalRules = await jl_loadGlobalRules(globalStorageUri);
    const workspaceRules = workspaceUri
        ? await jl_loadWorkspaceRules(workspaceUri)
        : [];

    return [...globalRules, ...workspaceRules];
}
