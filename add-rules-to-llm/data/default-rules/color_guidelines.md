# color_guidelines.md

Reglas de estilo visual y paleta de colores base para interfaces desarrolladas por Juan Luis Martel, pensadas para mantener una estética clara, limpia y profesional en aplicaciones web, especialmente para Electronica School.

## Paleta de Colores Base

- **Color principal (primario):** `#1177cc`  
  Uso: botones, enlaces destacados, cabeceras de tarjetas, íconos principales

- **Fondo general:** `#ffffff`  
  Uso: fondo de páginas, contenedores principales

- **Texto principal:** `#000000` (negro puro)  
  Uso: títulos, textos destacados

- **Texto secundario:** `#555555`  
  Uso: descripciones, detalles, metainformación

- **Bordes y líneas suaves:** `#dddddd`  
  Uso: separadores, bordes de inputs, contenedores

- **Hover de botones:** tono más oscuro del primario: `#0d5ea3`

- **Color de fondo alternativo en filas (tablas):** `#f9f9f9`

## Aplicaciones y ejemplos

### Botones

```css
button {
  background-color: #1177cc;
  color: #ffffff;
  border: none;
  padding: 0.5rem 1rem;
  border-radius: 6px;
}

button:hover {
  background-color: #0d5ea3;
}
```

### Tablas con filas alternas

```css
table tr:nth-child(even) {
  background-color: #f9f9f9;
}

table tr:nth-child(odd) {
  background-color: #ffffff;
}
```

### Cajas y tarjetas

```css
.card {
  background-color: #ffffff;
  border: 1px solid #dddddd;
  color: #000000;
  padding: 1rem;
  border-radius: 8px;
}
```

## Consideraciones

- Mantener el contraste alto para facilitar la lectura.
- Usar sombras suaves solo si aportan jerarquía.
- No abusar de colores fuera de la paleta definida.
- Aplicar la regla de accesibilidad: contrastes mayores a 4.5:1 para texto.

## Tailwind CSS (extend theme)

```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#1177cc',
        secondary: '#555555',
        background: '#ffffff',
        border: '#dddddd',
        rowalt: '#f9f9f9',
        hover: '#0d5ea3',
      }
    }
  }
}
```

## Utilización general

- La clase base para botones debe ser `.btn` o `.els-btn`
- Las tablas deben usar `.tabla` o `.els-tabla`
- Aplicar clases específicas para estados como `hover`, `disabled`, `active` siempre que sea posible
