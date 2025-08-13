# Reglas para Dropzone.js

## Principios generales

- Utilizar Dropzone.js solo para formularios de carga que realmente requieran arrastrar y soltar.
- Evitar duplicar formularios: cada instancia debe estar bien identificada con un ID único.
- Siempre que sea posible, inicializar Dropzone de forma **manual** (no usar `autoDiscover`).

## Inicialización

```javascript
Dropzone.autoDiscover = false;

const elsDropzone = new Dropzone("#els-subida-archivos", {
  url: "/api/subir",
  maxFiles: 5,
  maxFilesize: 10, // MB
  acceptedFiles: ".jpg,.jpeg,.png,.pdf",
  paramName: "archivo",
  dictDefaultMessage: "Arrastra archivos aquí o haz clic para subir",
  headers: {
	"X-CSRFToken": "{{ csrf_token }}"
  },
  init: function () {
	this.on("success", function (file, response) {
	  console.log("Archivo subido:", response);
	});
	this.on("error", function (file, errorMessage) {
	  console.error("Error al subir:", errorMessage);
	});
  }
});
````

## Buenas prácticas

* Prefijar siempre el `id` del contenedor con `els-`, por ejemplo: `#els-dropzone-leccion`.
* Usar `paramName: "archivo"` si el backend espera esa clave.
* Configurar `maxFiles` y `maxFilesize` de acuerdo con las políticas del proyecto.
* Definir `acceptedFiles` explícitamente para limitar tipos permitidos.
* Usar encabezados personalizados (`headers`) si se requiere autenticación o CSRF.
* Incluir mensajes personalizados (`dictDefaultMessage`, etc.) para localización en español.

## Integración con Flask

* Endpoint Flask debe validar:

  * Método `POST`
  * Tipo MIME del archivo
  * Tamaño máximo permitido
* Usar `werkzeug.utils.secure_filename` para guardar archivos.
* Subidas deben ir a una carpeta segura (`/static/uploads/`) y fuera del alcance de ejecución.
* Validar el contenido del archivo si es sensible (no confiar solo en la extensión).

## Ejemplo de HTML

```html
<form id="els-subida-archivos" class="dropzone border border-dashed p-4 rounded-lg bg-[#f9f9f9]">
  <div class="dz-message">Arrastra tus archivos aquí o haz clic para seleccionarlos</div>
</form>
```

## Estilos recomendados (Tailwind)

```html
<form id="els-dropzone" class="dropzone border-2 border-dashed border-gray-300 p-6 rounded-xl bg-white shadow-sm text-center text-gray-600 text-sm">
  <div class="dz-message">Arrastra aquí o haz clic para subir</div>
</form>
```

## Restricciones

* No permitir múltiples instancias automáticas en la misma página.
* No usar Dropzone junto a otros plugins de subida simultáneamente.
* No permitir más de `5` archivos ni archivos mayores de `10MB` por defecto.
* No aceptar tipos de archivo peligrosos (`.exe`, `.php`, etc.)
* No confiar en la validación client-side únicamente.

## Seguridad

* Validar `Content-Type` y extensión.
* Verificar que el archivo no ejecute código malicioso.
* Guardar los archivos renombrados con UUID o hash.
* Limitar permisos de carpeta de subida (solo lectura pública).

```

¿Deseas extenderlo con integración avanzada como previsualización o eliminación?
```
