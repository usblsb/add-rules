datatables_config.md
# Configuración de dataTables.js
Siempre que uses la libreria de dataTables.js debes de seguir estas ordenes.

## Urls de las CDN obligatorios
```html
    <link rel="stylesheet" href="https://cdn.datatables.net/2.0.8/css/dataTables.tailwindcss.css">
    <script src="https://cdn.datatables.net/2.0.8/js/dataTables.js"></script>
    <script src="https://cdn.datatables.net/2.0.8/js/dataTables.tailwindcss.js"></script>
```

## Comportamiento General de DataTables
- Usar el Server-Side, que permite que la ordenación se realice en el servidor
  sobre el conjunto completo de datos de la base de datos, en lugar de solo
  sobre los datos cargados en el cliente.
- Debes de implementar el server-side processing de DataTables en el backend 
para que maneje correctamente los parámetros de ordenación, búsqueda y
paginación.
- Activar búsqueda (`searching: true`) en la parte superior.
- Paginación habilitada (`paging: true`) en la parte inferior.
- Ordenamiento de columnas activo (`ordering: true`).
- Mostrar información de tabla (`info: true`).
- Permitir cambio de longitud de página (`lengthChange: true`) con opciones: 10, 20, 50, 100.
- Desactivar `autoWidth` para permitir control manual de anchos.
- Habilitar diseño responsive (`responsive: true`).
- Usar `serverSide: true` con backend alimentado por MySQL.
- Mostrar indicador de carga (`processing: true`) mientras se consulta.
- Desactivar `stateSave` (no guardar estado entre recargas).
- Activar `deferRender` para mejorar rendimiento con muchas filas.
- Usar scroll horizontal (`scrollX: true`) y limitar altura vertical (`scrollY: '400px'`).
- Todos los encabezados son ordenables; no usar `columnDefs`.
- Fuente de datos vía `ajax`.
- Light mode.

## Estilos Light mode con Tailwind CSS v4.0
- Siempre usaras Tailwind CSS v4.0
- Integrar clases `tailwind` en `<table>`: `w-full text-sm text-left text-gray-700 dark:text-gray-300`
- Usar `<thead>` con clases: `bg-gray-50 dark:bg-gray-700 text-xs text-gray-500 uppercase tracking-wider`
- Estilizar filas `<tr>` alternando fondo: `even:bg-gray-100 odd:bg-white dark:even:bg-gray-800`
- Usar bordes con `border-b`, `border-gray-200`
- Añadir espaciado vertical con `py-2` en celdas `<td>`

## Localización
- El idioma debe definirse *inline* usando el objeto `language` con traducción manual al español.

## Ejemplo de inicialización en JS

```javascript
$('#miTabla').DataTable({
  searching: true,
  paging: true,
  ordering: true,
  info: true,
  lengthChange: true,
  pageLength: 10,
  autoWidth: false,
  responsive: true,
  serverSide: true,
  processing: true,
  stateSave: false,
  deferRender: true,
  scrollX: true,
  scrollY: '400px',
  ajax: '/api/data',
  language: {
    search: "Buscar:",
    lengthMenu: "Mostrar _MENU_ entradas",
    info: "Mostrando _START_ a _END_ de _TOTAL_ entradas",
    paginate: {
      first: "Primero",
      last: "Último",
      next: "Siguiente",
      previous: "Anterior"
    },
    processing: "Cargando...",
    zeroRecords: "No se encontraron resultados"
  }
});
```

## Usar CDN de cloudflare para la carga de los scripts de de DataTables y Tailwind CSS v4.0.