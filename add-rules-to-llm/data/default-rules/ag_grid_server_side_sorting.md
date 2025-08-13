# ag_grid_server_side_sorting.md

Reglas para Implementar ordenación real en servidor para AG Grid Community v31+ evitando limitaciones de memoria y garantizando que cada clic en el header desencadene una nueva petición al backend.

## Descripción AG Grid – Ordenación Server-Side (v31+):

- **Interceptar** el evento de ordenación con `onSortChanged` en `gridOptions`.
- **Extraer** el modelo de ordenación usando una función helper que use `getColumnState()` (v31+) o, como fallback, `getSortModel()`.
- **Prevenir** la ordenación client-side aplicando `comparator: () => 0` en cada columna `sortable`.
- **Enviar** una petición AJAX/Fetch al endpoint con payload:
  - `startRow`, `endRow`
  - `sortModel` (array de `{ colId, sort }`)
  - `filterModel`
  - búsquedas personalizadas (`codart_search`, `descart_search`, `globalSearch`)
- **Mapear** cada `colId` de AG Grid a su columna SQL correspondiente con un diccionario seguro en backend.
- **Validar** que la dirección sea `ASC` o `DESC` y construir dinámicamente la cláusula `ORDER BY`.
- **Paginación** con `OFFSET/FETCH` (SQL Server) o `LIMIT/OFFSET` (MySQL).
- **Formatear** la respuesta JSON como:
  ```json
  {
	"rowData": [...],
	"totalRows": número,
	"lastRow": número|null
  }

## ✅ Ajustes por defecto recomendados para DataTables
  ```json
{
  serverSide: true,
  processing: true,

  searching: true,
  paging: true,
  pageLength: 20,
  lengthMenu: [[10, 20, 50, 100], [10, 20, 50, 100]],
  order: [[0, "asc"]],
  responsive: true,

  language: {
    url: "/static/js/datatables/es-ES.json" // o usar Flask: '{{ url_for("static", filename="js/datatables/es-ES.json") }}'
  },

  dom:
    '<"flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4"<"flex-1"f><"flex-shrink-0"l>>' +
    '<"overflow-x-auto"t>' +
    '<"flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-4"<"flex-1"i><"flex-shrink-0"p>>'
}


  ### Ajustes posibles

  - **Debounce** en `onSortChanged` para agrupar clics rápidos y reducir peticiones.
  - Migrar AJAX de jQuery a **Fetch/async-await** para modernizar el código.
  - Añadir **tipado TypeScript** en funciones frontend para mayor robustez.
  - Personalizar **CSS** de la grid (`rowHeight`, `headerHeight`, `cellStyle`) según diseño.
  - Ajustar **cache** (`rowBuffer`, `cacheBlockSize`, `maxBlocksInCache`) para mejorar rendimiento con millones de filas.
  - Incorporar **logging avanzado** en backend (niveles DEBUG/ERROR, IDs de correlación).
  - Extender el **mapeo de columnas** usando un ORM (por ejemplo SQLAlchemy) en lugar de diccionario estático.
  - Soportar **ordenación múltiple** mejorando la función helper para manejar varios `sortIndex`.
  - Incluir **pruebas unitarias** (Jest para JS, Pytest para Python) para los helpers y endpoints.
  - Adaptar la **paginación** a cursores del SGBD cuando sea posible (p. ej., PostgreSQL cursors).
  - Definir **reglas de estilo CSS** para los headers y celdas (colores, bordes, tipografía) en `defaultColDef.cellStyle`.
  - Agregar **control de versiones** del script (commits automáticos) al actualizar la configuración de la grid.
  - Implementar **internacionalización** en mensajes de feedback (`mostrarMensajeTemporal`).
  - Ajustar la lógica para **filtros** avanzados y combinarlos con la ordenación server-side.

---------

## Estado actual de `gridApi.getSortModel` en AG Grid v31

En AG Grid v31 y versiones más recientes, la función `gridApi.getSortModel()` **ya no es válida** y ha sido eliminada de la API. Este cambio se introdujo desde la versión 24.0.0, en la que tanto `getSortModel()` como `setSortModel()` fueron primero depreciadas y luego removidas de la API principal[1][2][3].

### ¿Cómo obtener el modelo de ordenamiento ahora?

Actualmente, **la información de ordenamiento forma parte del "Column State"**. Para consultar el estado actual de ordenamiento debes usar la API de la columna, específicamente el método `columnApi.getColumnState()`:

```js
const columnState = columnApi.getColumnState();
// Filtra solo las columnas que están ordenadas
const sortState = columnState.filter(col => col.sort);
```

Cada objeto del estado de columna puede incluir un campo `sort` con los valores `'asc'`, `'desc'` o `undefined`, indicando el tipo de orden aplicado sobre esa columna.

### Resumen de cambios relevantes en AG Grid v31

- **Eliminado:** `gridApi.getSortModel()` y `gridApi.setSortModel()`
- **Nuevo método:** Utilizar `columnApi.getColumnState()` para consultar el estado de ordenamiento y otros atributos de columnas[1][2].
- **Aplicar nuevo orden:** Para establecer el ordenamiento, se utiliza `columnApi.applyColumnState()` con la propiedad `sort` en el estado de columnas.

### Ejemplo de código

```js
// Obtener las columnas ordenadas y su dirección
const sortColumns = columnApi.getColumnState()
  .filter(col => col.sort)
  .map(col => ({
    colId: col.colId,
    sort: col.sort   // 'asc' o 'desc'
  }));
```

### Referencias útiles

- Consulta de estado de columnas: `columnApi.getColumnState()`
- Aplicación de estado de columnas: `columnApi.applyColumnState()`

**Importante:** Ya no se debe usar `gridApi.getSortModel()` desde AG Grid v31 en adelante; el enfoque correcto es trabajar a través del estado de columnas utilizando la API de columnas.
