# mysql\_table\_standars.md

Reglas a usar cuando creas bases de datos y tablas en mysql y para WordPress

## Prefijo en Tablas

- Toda tabla debe comenzar con el prefijo `els_`.
- Ejemplo: `els_users`, `els_orders`.

## Charset y Collation

- Al crear tablas, se debe usar siempre:
  - `CHARACTER SET`: `utf8mb4`
  - `COLLATE`: `utf8mb4_unicode_520_ci`
- Estos valores aseguran compatibilidad máxima con emojis y una clasificación precisa de cadenas.

## Comentarios Descriptivos

- Añadir `COMMENT` en:
  - Cada tabla para describir su propósito.
  - Cada columna para aclarar su función.
- Esto mejora la mantenibilidad y documentación del esquema.

## Uso de Fechas

- Se recomienda el tipo `DATETIME` en lugar de `TIMESTAMP` para los campos de fecha y hora.
- Esto garantiza **mayor compatibilidad futura** entre versiones de MySQL/MariaDB y mejor manejo de zonas horarias en algunas integraciones.
- Los campos de actualización deben seguir siempre este formato:

```sql
fecha_actualizacion DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT 'Fecha de la última actualización del registro - Forzar migración'
```

## Ejemplo

```sql
CREATE TABLE els_users (
  id INT AUTO_INCREMENT PRIMARY KEY COMMENT 'Identificador único del usuario',
  email VARCHAR(255) NOT NULL COMMENT 'Correo electrónico del usuario',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT 'Fecha de creación',
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT 'Ultima actualización'
)
ENGINE=InnoDB
DEFAULT CHARSET=utf8mb4
COLLATE=utf8mb4_unicode_520_ci
COMMENT='Tabla de usuarios de la plataforma';
```

