# Manual de Uso: Ralph Orchestrator en Antigravity

**Ralph Orchestrator** es tu agente autónomo integrado en Antigravity. Funciona en un bucle "infinito" (hasta completar la tarea), permitiéndole corregir sus propios errores, ejecutar pruebas y verificar su trabajo sin supervisión constante.

## Flujo de Trabajo Básico

El flujo para usar Ralph es siempre el mismo:

1.  **Definir la Tarea**: Escribes lo que quieres en el archivo `PROMPT.md` (en la raíz del proyecto).
2.  **Ejecutar**: Corres el comando `ralph run` en la terminal.
3.  **Supervisar (Opcional)**: Ralph trabajará solo. Puedes ver su progreso en la terminal.

---

## Ejemplo Práctico: Actualizar Documentación

Imagina que has hecho cambios en el código de un módulo y necesitas que la documentación refleje esos cambios. En lugar de hacerlo manualmente, le pides a Ralph que lo haga.

### 1. Preparar el `PROMPT.md`

Edita el archivo `/Users/Shared/odoo19_prod/PROMPT.md` con las siguientes instrucciones claras:

```markdown
# Tarea: Actualizar Documentación del Módulo 'ventas_custom'

**Objetivo**: Actualizar el archivo `README.md` del módulo para que coincida con el código actual.

**Instrucciones**:
1.  Lee el código fuente en `custom_addons/ventas_custom/models/venta.py` para entender los nuevos campos agregados.
2.  Lee el archivo de documentación actual `custom_addons/ventas_custom/README.md`.
3.  Identifica las discrepancias (campos faltantes o tipos de datos cambiados).
4.  Edita `custom_addons/ventas_custom/README.md` para agregar una tabla con los nuevos campos y sus descripciones.
5.  Mantén el formato Markdown existente.

**Criterios de Finalización**:
- El README debe mencionar explícitamente los campos `x_tipo_cliente` y `x_descuento_especial`.
- No debe haber errores de sintaxis Markdown.
```

### 2. Ejecutar Ralph

Tienes dos opciones para iniciarlo:

**Opción A: Desde el Menú (Más Rápido)**
1. Ve al menú superior: **Terminal** -> **Run Task...**
2. Selecciona **"Ejecutar Ralph Wiggum (Antigravity)"**.
Esto lanzará el agente automáticamente sin que tengas que escribir nada.

**Opción B: Desde la Terminal (Orquestador)**
Si prefieres usar la línea de comandos manualmente:

```bash
ralph run
```

**Opción C: Usando la Extensión Nativa**
También tienes instalada la versión nativa del CLI:
```bash
gemini ralph
```
*(Funciona igual, pero es una implementación puramente nativa de Gemini).*

### 3. Qué hará Ralph (Automáticamente)

1.  **Análisis**: Ralph leerá `venta.py` y el `README.md` actual.
2.  **Planificación**: Decidirá qué texto insertar y dónde.
3.  **Edición**: Modificará el archivo `README.md`.

4.  **Finalización**: Cuando crea que ha cumplido todos los criterios, detendrá el bucle.

---

## Consejos para Mejores Resultados

*   **Sé Específico**: Ralph no adivina. Si quieres una tabla, pide una tabla. Si quieres inglés, especifica el idioma.
*   **Iteración**: Si Ralph no lo hace perfecto a la primera, edita el `PROMPT.md` con feedback (ej. "El formato de la tabla está mal, usa columnas A y B") y vuelve a ejecutar `ralph run`. Ralph continuará desde donde se quedó o corregirá su trabajo.
*   **Contexto**: Si la tarea es compleja, menciona explícitamente los archivos clave que debe leer.

## Comandos Útiles

| Comando | Descripción |
| :--- | :--- |
| `ralph run` | Inicia el agente con la tarea actual de `PROMPT.md`. |
| `ralph status` | Muestra qué está haciendo el agente (útil si lo ejecutas en segundo plano). |
| `ralph clean` | Borra la "memoria" a corto plazo de Ralph (útil para empezar una tarea totalmente nueva). |

---

## Configuración para Nuevos Proyectos

Dado que ya tienes **Ralph Orchestrator** y **Gemini CLI** instalados en tu sistema, para usar Ralph en un **nuevo proyecto** solo necesitas configurarlo:

1.  **Inicializar**:
    Ejecuta el siguiente comando en la raíz del nuevo proyecto:
    ```bash
    ralph init
    ```

2.  **Configurar `ralph.yml`**:
    Edita el archivo `ralph.yml` generado para usar el adaptador **ACP** (Gemini):

    ```yaml
    # Cambiar 'agent: auto' por:
    agent: acp

    # ... (más abajo) ...

    # En la sección 'adapters > acp > tool_permissions':
    tool_permissions:
      # Cambiar cualquier valor por defecto a 'gemini' (el comando global)
      agent_command: gemini
    ```

¡Y listo! Ya puedes crear tu `PROMPT.md` y ejecutar `ralph run`.

---

## Cambiar el Modelo de IA (Flash vs Pro)

Por defecto, Ralph usa **Gemini 1.5 Flash** (rápido y económico). Si necesitas más capacidad de razonamiento para tareas complejas, puedes cambiar a **Gemini 1.5 Pro**.

### Cómo cambiarlo:

1.  Abre el archivo `ralph.yml`.
2.  Busca la sección `adapters > acp > tool_permissions`.
3.  Modifica `agent_args`.

**Para usar Gemini 1.5 Pro:**
```yaml
agent_args: ["--model", "gemini-1.5-pro"]
```

**Para volver a Flash (Por defecto):**
```yaml
agent_args: []
```
*(O explícitamente `["--model", "gemini-1.5-flash"]`)*
