# tailwind_colors_and_ui.md

Reglas personalizadas de estilo visual y diseño para proyectos con Tailwind CSS v4.0. Estas reglas garantizan una apariencia coherente, profesional y ligera, basada en los gustos y criterios de Juan Luis Martel.

## Paleta de colores base

- `--accent` (color principal): `#1177cc`
- `--base`: `#f0f0f0`
- `--base-2`: `#f7f8f9`
- `--base-3`: `#ffffff`
- `--contrast`: `#222222`
- `--contrast-2`: `#575760`
- `--contrast-3`: `#b2b2be`
- `--border`: `#dddddd`

## Tipografía

- Fuente recomendada: `"Archivo"` como fuente principal.
- Fuente recomendada para mostrar datos de tablas: `"monospace"`.
- Títulos (h1–h6) sin subrayado y con margen vertical (`margin-block: 1lh`).
- Enlaces heredan color del texto del encabezado.
- Color por defecto de los títulos: `#1c1819`

## Componentes UI

### Botones

```html
<button class="bg-[#1177cc] text-white hover:bg-[#0d5ea3] px-4 py-2 rounded shadow-sm text-sm">
  Guardar
</button>
```

### Tablas

```html
<table class="w-full text-sm text-left text-gray-800 border border-[#dddddd]">
  <thead class="bg-[#f0f0f0] text-xs text-[#575760] uppercase tracking-wide">
    <!-- headers -->
  </thead>
  <tbody>
    <tr class="odd:bg-[#ffffff] even:bg-[#f7f8f9]">
      <td class="py-2 px-4 border-b border-[#dddddd]">...</td>
    </tr>
  </tbody>
</table>
```

### Formularios

```html
<input type="text" class="w-full border border-[#dddddd] rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#1177cc]">
```

### Tarjetas

```html
<div class="bg-[#ffffff] border border-[#dddddd] p-4 rounded-lg shadow-sm">
  <!-- contenido -->
</div>
```

## Tailwind Configuración Extendida

```js
// tailwind.config.js
module.exports = {
  darkMode: false,
  theme: {
    extend: {
      fontFamily: {
        archivo: ['Archivo', 'sans-serif']
      },
      colors: {
        accent: '#1177cc',
        contrast: '#222222',
        contrast2: '#575760',
        contrast3: '#b2b2be',
        base: '#f0f0f0',
        base2: '#f7f8f9',
        base3: '#ffffff',
        border: '#dddddd'
      },
      borderRadius: {
        DEFAULT: '8px'
      }
    }
  }
}
```

## Recomendaciones

- Usar siempre las mismas clases para elementos repetidos (`.els-btn`, `.els-tabla`, `.els-card`)
- No usar colores directos como `text-blue-500`, sustituirlos por clases personalizadas (`text-accent`)
- Aplicar `rounded`, `shadow-sm`, `text-sm`, `tracking-wide` para una estética limpia y uniforme
