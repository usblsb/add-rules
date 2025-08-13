# cdn_usage_guidelines.md

Reglas de estilo para el uso de CDN en proyectos HTML, WordPress, Flask y temas con carga de recursos externos.

## Preferencias de CDN

- Usar preferiblemente **Cloudflare CDN** (`https://cdnjs.cloudflare.com`) para la mayoría de librerías conocidas.
- Evitar mezclar múltiples CDN en un mismo proyecto (ej. jsDelivr, unpkg, GoogleCDN).
- Siempre que sea posible, utilizar la versión con atributo `integrity`.

## Comentarios antes de cada inclusión

- Antes de cada `<link>` o `<script>` que cargue desde una CDN, añadir un comentario descriptivo con:
  - El nombre de la librería
  - La versión usada
  - El propósito de uso

**Ejemplo correcto:**

```
<!-- Jodit Editor v4.2.27 - Editor WYSIWYG para campos de texto enriquecido -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/jodit/4.2.27/es2021/jodit.fat.min.css"
      integrity="sha512-fF5+q0FeDBwH38Qi9PtCB0RM+mzYx5+cvawlmtrvfmJpLiCp6zdcIUUerNCNmKqqpqLoHWK1Sz1QTDolZ8G0WA=="
      crossorigin="anonymous" referrerpolicy="no-referrer" />
```

```
<!-- Tailwind CSS v3.3.5 - Utilidades de estilo CSS -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/tailwindcss/3.3.5/tailwind.min.js"
        integrity="sha384-XYZ123..." crossorigin="anonymous" referrerpolicy="no-referrer"></script>
```

## Atributos obligatorios

Cuando se carga contenido desde CDN, se deben usar los siguientes atributos cuando estén disponibles:

- `integrity` (Subresource Integrity)
- `crossorigin="anonymous"`
- `referrerpolicy="no-referrer"`

## Estilo y organización

- Agrupar los `<link>` en el `<head>` ordenados por orden alfabético o dependencia
- Agrupar los `<script>` al final del `<body>` en el mismo orden
- Evitar minificar manualmente rutas o usar enlaces abreviados

## Recomendaciones adicionales

- Verificar que la versión especificada es estable y no una beta
- No usar enlaces a `latest` o `master` en producción
- Documentar versiones dentro del README del proyecto

## Excepciones

- Si no está disponible en Cloudflare, puede usarse jsDelivr o unpkg como respaldo, pero debe indicarse con comentario.
