# project_rules.md - Reglas del Proyecto (Versión simplificada)

## 0. Stack y dependencias

- **Backend**: Flask · Flask‑Pydantic · SQLAlchemy · Jinja2.
- **Frontend**: Tailwind CSS 4 (CDN) · HTMX · Jodit Editor · jQuery · DataTables · FilePond.
- **Base de datos**: MySQL (utf8mb4_unicode_520_ci).
- **HTTP**: Usar **Httpx** (asíncrono) en lugar de Requests siempre que sea posible.

---

## 1. Estándares de desarrollo

- Mantener código limpio y bien documentado inline.
- Versiones mínimas: PHP 8+, JavaScript moderno (ES6+), jQuery actualizado.
- Validar y sanear todas las entradas.
- No incluir claves ni secretos hard‑coded (usar `.env`).
- Evitar exponer datos sensibles en logs.
- Utilizar el ORM definido en `app.py` para inspeccionar la estructura de la BD y detectar errores.
- Revisar migraciones antes de cada despliegue.
- Emplear **type hints** y **Pydantic** en Python.
- Obtener siempre datos desde la base de datos, nunca hard‑coded.
- Añadir el atributo referrerpolicy a las imágenes remotas.
- En HTMX, usa Out-Of-Band Swaps o Actualizaciones Fuera de Banda. Para actualizar elementos específicos del DOM sin depender del objetivo original de la petición.

---

## 2. UI / UX

- Tailwind 4.0 con paleta personalizada `#1177cc` y grises suaves.
- Transiciones suaves (`transition-shadow`, `ease-in-out`).
- Usar como referencia los archivos de diseño existentes.
- Incluir sonidos de interacción en `/static/audio`.
- Colocar CSS adicionales en `/static/css`.

---

## 3. Buenas prácticas y seguridad

- Funciones seguras: `esc_html()`, `esc_attr()`, `htmlspecialchars()`.
- Minimizar dependencias externas.

---

## 4. Convención de prefijos `els_` y `els-`

### Prefijo `els_` (guion bajo)

- Funciones en PHP y Python — ejemplo: `els_guardar_diapositiva()`.
- Tablas y campos — ejemplo: `els_db_diapositivas`, campo `els_titulo`.
- Variables en HTML/JavaScript — ejemplo: `let els_slug = ...`.
- Constantes en MAYÚSCULAS con snake_case — ejemplo: `ELS_VERSION`.

### Prefijo `els-` (guion medio)

- Clases CSS — ejemplo: `.els-card-curso`, `.els-grid-responsive`.
- IDs en HTML — ejemplo: `<div id="els-modal-leccion">`.
- Formato general: `els-kebab-case` en minúsculas.

---

## 5. Reglas HTML y JavaScript

- Colocar funciones JS dentro de `<script></script>` o en `/static/js/*.js`.
- Crear macros HTML reutilizables en `/templates/macros/`.
- Despues de hacer cambios verifica lints.

---

## 6. Recordatorio final

Estas reglas son obligatorias para el proyecto. Ante dudas o conflictos, consultar al usuario antes de continuar.

