# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a VS Code extension called "Add Rules to LLM" that helps developers organize and distribute rule files to multiple LLM-based coding assistants (VS Code, Cursor, Roo, Cline, Trae, KiloCode, etc.). The extension manages rules in a `reglas_llm/` directory and applies them to various LLM destinations using different installation methods (copy, merge, append).

## Development Commands

```bash
# Install dependencies
npm install

# Compile TypeScript to JavaScript
npm run compile

# Watch mode for development (auto-compile on changes)
npm run watch

# Package extension as VSIX
npm run package
```

The compiled extension output goes to `./out/` directory.

## Architecture

### Main Components

1. **Extension Entry Point** (`src/extension.ts`)
   - Activates when workspace opens or commands are triggered
   - Creates/validates `reglas_llm/` folder in workspace root
   - Copies default rules from `data/default-rules/` if folder is empty
   - Creates `.vscode/llms.json` configuration file with workspace-specific LLM destinations
   - Registers TreeView provider, commands, and file system watchers

2. **LLM Registry** (`src/llms/registry.ts`)
   - Loads LLM configurations from `.vscode/llms.json` in workspace
   - Resolves platform-specific destination paths (macOS, Windows, Linux)
   - Provides default destination heuristics for common LLMs:
     - Roo Code → `~/.roo/`
     - Cline → `~/`
     - Cursor → `~/.cursor/rules/`
     - Trae → `~/.trae/rules`
     - VS Code → `~/`
     - KiloCode → `~/.kilocode/rules/`

3. **Installer** (`src/installers/install.ts`)
   - Handles three installation methods:
     - `copy`: Overwrites destination file with source
     - `merge`: Deep merges JSON objects, falls back to append for non-JSON
     - `append`: Adds content line-by-line avoiding duplicates
   - Expands paths: `~` (home), environment variables (`$VAR`, `%VAR%`), and `${workspaceFolder}`

4. **TreeView Provider** (`src/tree/RulesProvider.ts`)
   - Displays rules from `reglas_llm/` in sidebar
   - Tracks user selection for batch operations

5. **Commands** (`src/commands/`)
   - `addToLLM`: Apply selected rules to chosen LLM destinations
   - `addLLM`/`removeLLM`: Manage LLM registry entries
   - `addRule`/`removeRule`: Manage rule files
   - `syncFromJSON`/`syncToJSON`: Sync between `.vscode/llms.json` and settings
   - `generateWorkspaceLLMs`: Create/update workspace-specific LLM config

### Configuration Files

- **`.vscode/llms.json`**: Workspace-specific LLM destinations (auto-generated on activation)
- **`data/llms.examples.json`**: Example LLM configurations
- **`data/default-rules/`**: Default rule templates copied to new workspaces
- **Settings**: `add-rules.llms`, `add-rules.dryRunDefault`, `add-rules.showConfirmation`

### Key Design Patterns

- **Path Expansion**: The installer supports `~`, `${workspaceFolder}`, and environment variables in destination paths
- **Platform-Specific Destinations**: Each LLM entry has separate paths for macOS/Windows/Linux
- **Installation Methods**: Different merge strategies allow flexibility in how rules are applied to different LLMs
- **Dry Run Mode**: All install operations can be simulated without writing files

## Working with the Codebase

### Adding a New Installation Method

1. Add method to `ElsInstallConfig` interface in `src/llms/registry.ts`
2. Implement handler function in `src/installers/install.ts`
3. Add case to switch statement in `elsInstall()`

### Adding Default Rules

Place markdown or JSON files in `data/default-rules/`. These are automatically copied to `reglas_llm/` when a workspace is first opened with an empty rules folder.

### Modifying LLM Registry

The source of truth is `.vscode/llms.json` in each workspace. The extension auto-generates this file with sensible defaults on first activation. Users can edit it directly or use the sync commands to import/export from VS Code settings.

### Testing Installation Methods

Use the `add-rules.dryRunDefault` setting to test installation logic without writing files. Check the "Add Rules to LLM" output channel for logs.

## Important Notes

- The extension is written in Spanish (UI messages, comments)
- All file operations use VS Code's FileSystem API for consistency
- The TreeView refreshes automatically via file system watcher
- Command palette shows numbered menu items (1-7) for different operations
