# htmx\_usage\_rules.md

Reglas de uso de HTMX para proyectos basados en Flask, WordPress (con endpoints AJAX), o PHP personalizados. Estas convenciones aseguran una integración coherente y modular con el stack del usuario.

## Reglas generales

- Siempre usar atributos `hx-*` en vez de JavaScript manual para acciones simples.
- Usar `hx-post`, `hx-get`, `hx-put` para interactuar con endpoints backend.
- Incluir `hx-target` para definir el elemento que se actualizará.
- Incluir `hx-swap="outerHTML"` o `"innerHTML"` según necesidad.

## Reglas de estilo

- Prefijar IDs o clases con `els-` en elementos que usan HTMX:

```html
<div id="els-formulario-usuario" hx-post="/usuarios/guardar" hx-target="#resultado" hx-swap="innerHTML">
```

- No usar scripts JS innecesarios si HTMX lo puede manejar con `hx-` directo.
- Mantener los formularios ligeros con `hx-boost="true"` cuando aplique.

## Integración con formularios

- Incluir un `<div id="els-resultado">` como destino común de respuestas
- Usar `hx-trigger="submit"` explícitamente si el formulario tiene validaciones personalizadas
- Para formularios con archivos, usar `enctype="multipart/form-data"` y un endpoint que acepte POST nativo

## Buenas prácticas

- Añadir `data-els="htmx"` en componentes que serán cargados dinámicamente para identificar su origen
- No usar `innerHTML` en el backend, devolver fragmentos con contexto completo
- Todos los endpoints deben validar el método (`POST`, `GET`) y CSRF si corresponde
- **Preferir Out-Of-Band (OOB) updates** para actualizar contenido específico del frontend y sincronizar cambios en la base de datos en ambos sentidos, usando `hx-swap-oob="true"` en el elemento destino y devolviendo solo el fragmento HTML necesario, sin `<html>` ni `<body>`.

## Seguridad

- En Flask usar `@csrf.exempt` solo si estás validando manualmente tokens
- En WordPress usar `check_ajax_referer()` en endpoints HTMX

## Recomendación para triggers personalizados

- Cuando se utilice el header `HX-Trigger` desde el backend, se recomienda usar formato JSON para mayor compatibilidad:

```python
# Ejemplo en Flask
import json
resp.headers["HX-Trigger"] = json.dumps({
    "recargarPaginaCompleta": True,
    "mostrarToast": {"tipo": "éxito", "mensaje": "Guardado correctamente"}
})
```

Esto garantiza que HTMX dispare correctamente los eventos `htmx:trigger` con `event.detail.name` disponible en el frontend.

## Ejemplo completo (Flask)

```html
<form id="els-formulario-contacto" hx-post="/api/contactar" hx-target="#respuesta" hx-swap="innerHTML">
    <input name="nombre" required>
    <button type="submit">Enviar</button>
</form>
<div id="respuesta"></div>
```

## Ejemplo completo (WordPress)

```html
<div hx-post="/wp-admin/admin-ajax.php?action=guardar_dato" hx-target="#resultado" hx-include="[name='token']">
    <input type="hidden" name="token" value="<?php echo wp_create_nonce('accion'); ?>">
    <button class="els-btn">Guardar</button>
</div>
<div id="resultado"></div>
```

