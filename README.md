![Icono](add-rules-to-llm/images/icon.png)

![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)
[![Publisher](https://img.shields.io/badge/publisher-usblsb-blue)](https://github.com/usblsb)
![Version](https://img.shields.io/badge/version-3.1.0-green)

# Add Rules to LLM

**Extensión para gestionar y aplicar reglas de contexto a diferentes LLMs e IAs** (Cursor, Roo Code, Cline, Trae, KiloCode, etc.).

---

## ❓ ¿Para Qué Sirve?

Sirve para guardar reglas de LLM o asistentes de AI dentro de la extension y
luego usarla en cualquier LLM.

Cuando trabajas con asistentes de IA como Cursor, Roo Code o Cline, cada uno lee sus reglas de comportamiento de ubicaciones diferentes (`.cursor/rules/`, `.roo/`, etc.). 

**El problema**: Si tienes reglas de estilo de código, convenciones o instrucciones que quieres aplicar a varios LLMs, tienes que copiar manualmente cada fichero a cada ubicación.

**La solución**: Esta extensión te permite:

1. **Centralizar tus reglas** en un solo lugar
2. **Aplicarlas con un click** a cualquier LLM soportado
3. **Mantener reglas globales** que persisten entre proyectos
4. **Gestionar reglas locales** específicas por proyecto

---

## 🎯 Casos de Uso

| Situación | Cómo ayuda la extensión |
|-----------|------------------------|
| Tienes un estilo de código definido | Crea una regla y aplícala a Cursor, Roo, etc. |
| Cambias entre proyectos frecuentemente | Las reglas globales están siempre disponibles |
| Usas varios LLMs/IAs | Aplica la misma regla a todos con un click |
| Quieres reglas específicas por proyecto | Usa la carpeta `reglas_llm/` local |

---

## 🚀 Instalación

1. Descarga `add-rules-to-llm-3.1.0.vsix` de la carpeta `release/`
2. En VSCode: Extensions → `...` → **Install from VSIX...**
3. Selecciona el archivo descargado
4. Recarga la ventana

---

## 📁 Estructura de Archivos

### Al Abrir un Proyecto Nuevo

La extensión crea automáticamente:

```
tu-proyecto/
├── reglas_llm/           ← Carpeta para reglas locales (creada automáticamente)
│   └── README.md         ← Instrucciones de uso
└── ...
```

### Almacenamiento Global

Las reglas globales (que persisten entre proyectos) se guardan en:

```
~/Library/Application Support/Code/User/globalStorage/usblsb.add-rules-to-llm/
├── rules/                ← Tus reglas globales
│   ├── codestyle.md
│   ├── security.md
│   └── ...
└── llms.json             ← Configuración de LLMs
```

> **Nota**: En Windows y Linux la ruta varía según el sistema operativo.

---

## 🖱️ Cómo Usar la Extensión

### Panel Lateral "Add Rules"

Al instalar la extensión aparece un nuevo panel en la barra lateral con dos secciones:

- 📁 **Reglas Globales** - Disponibles en todos los proyectos
- 📁 **Reglas del Proyecto** - Solo para el proyecto actual

### Menús Contextuales (Click Derecho)

#### En el Explorer

Click derecho en cualquier archivo muestra tres submenús:

| Submenú | Opciones Disponibles |
|---------|---------------------|
| 📁 **Add Rules: Reglas** | Nueva Regla Global, Nueva Regla Proyecto, Editar, Eliminar, Importar |
| 🤖 **Add Rules: LLMs** | Añadir LLM, Eliminar LLM, Aplicar a LLM |
| ⚙️ **Add Rules: Sincronización** | Generar, Recargar, Exportar llms.json |

#### En el Panel Add Rules

Click derecho sobre una regla:

| Opción | Acción |
|--------|--------|
| **Aplicar a LLM** | Copia la regla al destino del LLM seleccionado |
| **Editar** | Abre la regla en el editor |
| **Eliminar** | Borra la regla |

---

## 📝 Flujo de Trabajo Típico

### 1. Crear una Regla Global

```
Click derecho en Explorer
→ 📁 Add Rules: Reglas
→ Nueva Regla Global
→ Introduce nombre (ej: "convenciones.md")
→ Escribe el contenido de la regla
→ Guardar
```

### 2. Aplicar Regla a un LLM

```
Panel "Add Rules" (barra lateral)
→ Click derecho en la regla
→ Aplicar a LLM
→ Selecciona destinos (Cursor, Roo, etc.)
→ Confirmar
```

La regla se copia automáticamente a la ubicación correcta de cada LLM.

### 3. Importar Reglas Existentes

Si ya tienes archivos de reglas:

```
Click derecho en Explorer
→ 📁 Add Rules: Reglas
→ Importar Regla
→ Selecciona archivos
→ Elige destino (Global o Proyecto)
```

---

## 🤖 LLMs Soportados

La extensión soporta estos destinos por defecto:

| LLM | Ubicación de Reglas |
|-----|---------------------|
| **Cursor** | `${workspaceFolder}/.cursor/rules/` |
| **Roo Code** | `${workspaceFolder}/.roo/` |
| **Trae** | `${workspaceFolder}/.trae/rules/` |
| **KiloCode** | `${workspaceFolder}/.kilocode/rules/` |
| **Cline** | `${workspaceFolder}/` |
| **VS Code** | `${workspaceFolder}/` |

### Añadir un LLM Personalizado

```
Click derecho → 🤖 Add Rules: LLMs → Añadir LLM
→ ID del LLM: ID único (ej: "mi-ia")
→ Nombre visible: Nombre del LLM o AI
→ Método de instalación (copy/merge/append)
→ Ruta destino: Dirección de la carpeta donde guarda el LLM las reglas
```

---

## ⚙️ Métodos de Instalación

| Método | Comportamiento |
|--------|----------------|
| `copy` | Copia el archivo completo (sobrescribe si existe) |
| `merge` | Fusiona contenido JSON; si no es JSON, hace append |
| `append` | Añade al final del archivo evitando duplicados |

---

## 📚 Ejemplo Práctico

### Escenario

Quieres que Cursor y Roo Code sigan las mismas convenciones de código.

### Pasos

1. **Crear la regla**:
   - Click derecho → Nueva Regla Global → `convenciones.md`
   - Escribe tus convenciones (reglas) de código
   - Guardar

2. **Aplicar a Cursor**:
   - Panel Add Rules → Click derecho en `convenciones.md`
   - Aplicar a LLM → Selecciona "Cursor" → Confirmar
   - La regla se copia a `.cursor/rules/convenciones.md`

3. **Aplicar a Roo Code**:
   - Mismo proceso, seleccionando "Roo Code"
   - La regla se copia a `.roo/convenciones.md`

4. **Resultado**: Ambos LLMs ahora siguen las mismas convenciones.

---

## 👤 Autor

**Juan Luis Martel Revuelta** - [@usblsb](https://github.com/usblsb) · Web: https://usblsb.com

## 📄 Licencia

MIT License - Ver `LICENSE.md` para más detalles.

---

## 🛠️ Desarrollo

### Compilar y Empaquetar

```bash
cd add-rules-to-llm
npm install
npm run compile
npm run package
```

El archivo `.vsix` se genera en el directorio actual.
