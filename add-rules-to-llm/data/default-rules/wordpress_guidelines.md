# wordpress_guidelines.md

Guía de estilo y buenas prácticas para el desarrollo de plugins y temas de WordPress.

## Estructura del Proyecto

- Separar claramente el código en carpetas:
  - `/includes/` para funciones reutilizables
  - `/assets/` para CSS, JS, imágenes
  - `/templates/` para vistas (HTML / PHP)
- Utilizar `els-plugin-name/` como carpeta raíz del plugin
- Prefijar todos los nombres con un identificador único (`els_` o `ele_`)

## PHP: Estilo y Convenciones

- Usar espacios (4) en lugar de tabs
- Colocar una sola instrucción por línea
- Nombrar funciones con `snake_case` y prefijo del proyecto:

```
function els_guardar_configuracion() {
    // lógica
}
```

- Validar todas las entradas de usuario con `sanitize_*` y `esc_*`
- Comprobar permisos antes de ejecutar acciones críticas:

```
if ( current_user_can( 'manage_options' ) ) {
    // acción permitida
}
```

- Evitar funciones `eval()`, `base64_decode()`, `create_function()`

## WordPress Hooks (acciones y filtros)

- Prefijar todas las acciones y filtros:

```
add_action( 'init', 'els_registrar_post_types' );
function els_registrar_post_types() {
    register_post_type( 'curso', [/* args */] );
}
```

- Documentar con comentarios qué hace cada hook

## Seguridad

- Nunca confiar en $_POST o $_GET sin sanitizar
- Usar `wp_nonce_field()` y `check_admin_referer()` en formularios
- Validar roles con `current_user_can()`
- No exponer rutas absolutas ni versiones en el frontend

## i18n (Internacionalización)

- Usar funciones de traducción:

```
__( 'Texto traducible', 'mi-plugin' );
_e( 'Imprimir directamente', 'mi-plugin' );
```

- Cargar el archivo `.pot` desde `/languages/`

## CSS y JS

- Prefijar todas las clases CSS con `els-`:

```
.els-boton {
    background-color: #0073aa;
}
```

- Usar `wp_enqueue_style()` y `wp_enqueue_script()` correctamente:

```
function els_cargar_estilos() {
    wp_enqueue_style( 'els-estilos', plugin_dir_url(__FILE__) . 'assets/css/estilo.css' );
}
add_action( 'wp_enqueue_scripts', 'els_cargar_estilos' );
```

## Estandarización de archivos

- Archivos de plugin:
  - Comentario de cabecera con información básica
  - `plugin-name.php` como punto de entrada principal
- Archivos de tema:
  - `functions.php`, `style.css`, `index.php`, etc.

## Base de datos

- Usar `$wpdb` con `prepare()` para consultas seguras:

```
$wpdb->prepare( "SELECT * FROM {$wpdb->prefix}tabla WHERE id = %d", $id );
```

- Prefijar todas las tablas personalizadas con `els_` 

- Cuando crees tablas o bases de datos usar siempre Charset 'utf8mb4' y
  Cotejamiento 'utf8mb4_unicode_520_ci'

## Recomendaciones Finales

- Mantener el código comentado y organizado
- Documentar todos los filtros y funciones públicas
- Probar compatibilidad con versiones LTS de PHP y WordPress
- Usar `error_log()` para debug, no `echo` o `var_dump` en producción
