# codestyle.md

Estándar de estilo de código para proyectos de Juan Luis Martel (electronica.school)

## Prefijos Personalizados

- Todas las clases **CSS** deben iniciar con `els-`
  - Ejemplo: `.els-contenedor`, `.els-boton`, `.els-tarjeta-curso`
- Todas las funciones deben iniciar con `ele_`
  - Ejemplo: `ele_validar_formulario()`, `ele_cargar_diapositiva()`

## Directrices de Estilo

- **Indentación**: 4 espacios (sin tabs)
- **Longitud máxima de línea**: 100 caracteres
- **Comillas**:
  - Python / PHP: `'simple'`
  - HTML / JS: `"dobles"`
- **Espaciado**:
  - 1 línea entre funciones
  - No espacios al final de línea
- **Nombres de variables**:
  - Python/PHP: `snake_case`
  - JS: `camelCase`
- **Funciones**:
  - Siempre comenzar con `ele_`
  - Comentario arriba explicando propósito
- **Clases CSS**:
  - Siempre comenzar con `els-`
  - Tailwind debe usarse como utilidad, pero los componentes personalizados deben ir con `els-`

## Organización del Código

- JS en archivos separados (`.js`)
- CSS modular: por componente, con prefijo `els-`
- Python: `app/`, `routes/`, `templates/`, `static/`, `models/`

## Documentación

- Python: usar docstrings con formato Google
- PHP: usar `@param`, `@return`, `@throws`
- JS: usar JSDoc si aplica

## Linting

- Python: `black`, `flake8`
- JS: `eslint` + `prettier`
- PHP: `phpcs` con PSR-12

## Notas adicionales

- Recomendado usar tailwind.config.js con prefix `els-`
- Para Arduino o MicroPython, usar funciones `ele_` para agrupar lógica
  por módulos
