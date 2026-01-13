---
active: true
iteration: 1
max_iterations: 0
completion_promise: null
started_at: "2026-01-12T21:20:00Z"
---

Esta es una extensión de VS Code llamada "Add Rules to LLM" que ayuda a los desarrolladores a organizar y distribuir archivos de reglas a múltiples asistentes de codificación basados en LLM (VS Code, Cursor, Roo, Cline, Trae, KiloCode, etc.). La extensión gestiona las reglas en un directorio `reglas_llm/` y las aplica a varios destinos de LLM utilizando diferentes métodos de instalación (copiar, fusionar, adjuntar).


NECESITO HACER ESTA MEJORA:

Modificar la extensión para DETENER la creación automática de:
CARPETA: "reglas_llm/" (en el root del workspace)
ARCHIVO: ".vscode/llms.json"
ARCHIVO: ".vscode/settings.json"

Esto evita problemas con `git clone` en directorios vacíos. La configuración debe moverse a `globalStorageUri`.


QUIERO QUE HAGAS UN DOCUMENTO CON ESTE FORMATO:

# Task: Stop Automatic File Creation in Workspace Root

## Requirements
- [ ] Modify `src/extension.ts`:
    - Remove call to `ensureRulesFolder` in `activate`.
    - Remove call to `elsCopyDefaultRulesIfEmpty`.
    - Replace `elsEnsureWorkspaceLLMsJson` with `elsEnsureGlobalLLMsJson` using `context.globalStorageUri`.
- [ ] Update `src/llms/registry.ts`:
    - Update `elsLoadRegistry` to accept `globalStorageUri`.
    - Modify `readWorkspaceLLMsFile` to read from global storage instead of `.vscode/llms.json`.
- [ ] Update Commands:
    - Pass `globalStorageUri` from `activate` to `elsRegisterAddToLLMCommand`, `elsRegisterLLMAdminCommands`, and `elsRegisterSyncCommands`.
    - Update `src/commands/addToLLM.ts` to use global storage for registry loading.
    - Update `src/commands/admin/llmManage.ts` to read/write to global storage.
- [ ] Verify `npm run compile` passes.

## Success Criteria
- [ ] Extension activation does NOT create `.vscode/` or `reglas_llm/` in a clean workspace.
- [ ] `llms.json` is created/found in the extension's global storage directory.
- [ ] "Add Rules: Add to LLM" retrieves settings from global storage correctly.
- [ ] All code compiles without errors.

Para conseguir lo que necesito hacer.
Este documento debes de guardarlo dentro del fichero `task.md`.
