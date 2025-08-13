![Icono](add-rules-to-llm/images/icon.png)

![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)
[![Publisher](https://img.shields.io/badge/publisher-your--publisher-blue)](https://github.com/your-publisher)

# Add Rules to LLM

Extensión para VS Code/Cursor/etc... que organiza tus archivos de reglas en `reglas_llm/` y los aplica a múltiples LLMs/apps (VS Code, Cursor, Roo, Trae, KiloCode, Cline…), mediante métodos `copy`, `merge` o `append`.

## ✨ Características Principales

- Crea/valida `reglas_llm/` al activar (si está vacía, añade reglas de ejemplo).
- Vista lateral dedicada con un TreeView y refresco automático.
- Aplicación de reglas a destinos (LLMs/apps) con `copy | merge | append`.
- Editor integrado para “Add new Rule” (textarea) sin diálogos.
- Alta/Baja de LLMs desde la paleta de comandos.
- Sincronización JSON ⇄ Settings (`llms.json` ↔ `add-rules.llms`).
- Expansión de rutas: `~`, variables de entorno y destinos por defecto por LLM.

## 🚀 Instalación

1. Genera/descarga el `.vsix` y abre el gestor de extensiones.
2. Menú “…” → Install from VSIX… → selecciona el archivo.
3. Recarga la ventana si se solicita.

Ubicación del instalador en este repo: `release/` (ahí encontrarás el `.vsix` listo para instalar).

## 🧩 Menú de Comandos (numerado)

![Add Rules Menu](add-rules-to-llm/media/add_rules_menu_help.png)

1. Add Rules: Remove LLM
   - Elimina un destino registrado en `add-rules.llms` (Settings de usuario).
2. Add Rules: Add new LLM
   - Asistente para crear un nuevo destino: ID, nombre, método y ruta. Si dejas vacío el destino, usará la raíz del workspace. El placeholder sugiere una ruta según el tipo (Cursor, Roo, etc.).
   - Métodos de instalación (menú descriptivo):
     - COPY: Copia el archivo tal cual al destino.
     - MERGE: Fusiona contenido si es JSON (si no es JSON o falla, cae a append).
     - APPEND: Añade el contenido al final del archivo.
3. Add Rules: Add new Rule
   - Editor integrado (textarea) para escribir o pegar una regla. Guarda directamente en `reglas_llm/<nombre>` sin diálogos extra.
4. Add Rules: Add to LLM
   - Aplica las reglas seleccionadas al/los destinos elegidos. Respeta el `install.method` de cada destino.
5. Add Rules: Remove Rule
   - Lista las reglas de `reglas_llm` y elimina la elegida.
6. Add Rules: Sync JSON to Settings
   - Lee `llms.json` del workspace y lo sincroniza a Settings (`add-rules.llms`).
7. Add Rules: Sync Settings to JSON
   - Vuelca `add-rules.llms` de Settings a `llms.json` en el workspace.

## ⚙️ Configuración

Ejemplo mínimo (macOS):

```json
{
	"add-rules.llms": [
		{
			"id": "cursor",
			"name": "Cursor",
			"kind": "vscode-clone",
			"platforms": ["macos"],
			"destinations": {
				"macos": "${workspaceFolder}/.cursor/rules/",
				"windows": "${workspaceFolder}/.cursor/rules/",
				"linux": "${workspaceFolder}/.cursor/rules/"
			},
			"install": {
				"method": "copy"
			}
		}
	],
	"add-rules.dryRunDefault": false
}
```

Notas:

- Si `add-rules.dryRunDefault` es `true`, las operaciones no escriben (simulación).
- Si no defines `destinations` para tu OS, se usará una ruta por defecto heurística.

## Métodos de instalación

- copy: copia los ficheros tal cual en el destino (sobrescribe si existe).
- merge: si el archivo es JSON, fusiona; si no, realiza append único por líneas.
- append: anexa el contenido al final del archivo destino evitando duplicados por línea.

## 🧭 Destinos por defecto (heurística)

- Roo Code → `~/.roo/`
- Cline → `~/`
- Cursor → `~/.cursor/rules/`
- Trae → `~/.trae/rules`
- VS Code → `~/`
- KiloCode → `~/.kilocode/rules/`
- Default → `~/rules/`

## 👤 Autor

- **Juan Luis Martel Revuelta** - [@usblsb](https://github.com/usblsb) · Web: https://usblsb.com

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Consulta el archivo `LICENSE.md` para más detalles.

- Implementación y colaboración asistida por IA siguiendo las especificaciones del proyecto.

## 🛠️ Developer

- Directorio para añadir reglas por defecto de LLM: `data/default-rules/`.
  - Coloca ahí tus ficheros de reglas (`.md`, `.json`, etc.).
  - En un workspace nuevo, si `reglas_llm/` está vacío, estas reglas se copian automáticamente.
- Crear paquete VSIX:
  - Requisitos: tener `vsce` instalado si ejecutas el comando directamente (ya existe script).
  - Comandos desde este directorio:

```bash
npm install
npm run compile
npm run package
```

El archivo resultante `add-rules-to-llm-<version>.vsix` se genera en este mismo directorio.
