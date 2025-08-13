# naming_conventions.md

Convenciones de nombres para funciones, clases, variables, archivos y estilos en proyectos desarrollados por Juan Luis Martel, especialmente para WordPress, Flask, PHP, JS, y entornos integrados con Tailwind o HTMX.

## Prefijos obligatorios

- Usar `els_` para:
  - Funciones en PHP, Python
  - Nombres de campos, variables HTML
- Usar `els-` para:
  - Clases CSS personalizadas
  - Identificadores en HTML

**Ejemplos:**

```php
function els_guardar_usuario() { ... }
<input name="els_nombre">
<div class="els-card els-destacado">
```

## Estilo de nombres

- **Funciones PHP y Python**: `snake_case`
- **Variables en JS**: `camelCase`
- **Nombres de archivos**: `snake_case` o `kebab-case`, sin espacios ni mayúsculas

## Archivos y estructuras

- Archivos de plantilla: `editar_diapositiva.html`, `form_curso.html`
- Scripts JS: `cargar_diapositivas.js`, `validar_formulario.js`
- CSS: clases con `els-` agrupadas por componente

## Restricciones

- No usar nombres genéricos como `test`, `temp`, `data`
- No usar espacios ni mayúsculas en nombres de archivos
- No usar prefijos que puedan colisionar con librerías comunes (`wp_`, `js_`, etc.)

## Recomendaciones

- Usar un nombre que describa exactamente lo que hace la función o el archivo
- Evitar abreviaturas si no son estándares conocidos
- Agrupar funciones relacionadas con un prefijo común (ej. `els_diapositiva_*`)
