# database_guidelines.md

Guía de buenas prácticas para la creación, configuración y mantenimiento de bases de datos en proyectos WordPress, Flask, PHP y otros entornos con MySQL, SQLite y PostgreSQL.

## WordPress (MySQL/MariaDB)

- Siempre usar el siguiente charset y collation:
  - `CHARSET`: `utf8mb4`
  - `COLLATE`: `utf8mb4_unicode_520_ci`
- Usar prefijos claros para evitar colisiones:
  - `wp_` para tablas nativas
  - `wp_els_` para plugins personalizados

**Ejemplo:**

```sql
CREATE TABLE wp_els_diapositivas (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    contenido LONGTEXT,
    fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_520_ci;
```

- Siempre definir claves primarias
- Evitar usar `TEXT` o `BLOB` si no es necesario (índices limitados)
- Indexar columnas que se usen en filtros (`WHERE`) o joins

## Flask + SQLAlchemy (MySQL)

- Declarar explícitamente `utf8mb4` en la cadena de conexión:

```python
SQLALCHEMY_DATABASE_URI = "mysql+pymysql://user:pass@localhost/db?charset=utf8mb4"
```

- Usar `Unicode` o `UnicodeText` en modelos

```python
titulo = db.Column(db.Unicode(255), nullable=False)
contenido = db.Column(db.UnicodeText)
```

## SQLite

- No es necesario definir charset; guarda internamente como UTF-8 o UTF-16
- Recomendado para pruebas, prototipos o entornos de bajo tráfico
- Evitar en sistemas multiusuario concurrentes
- Añadir índices manualmente cuando se usan `JOIN` o `ORDER BY` pesados

## PostgreSQL

- Usar `UTF8` como encoding al crear la base:

```bash
createdb -E UTF8 nombre_basedatos
```

- Crear esquemas por módulo si es un sistema grande
- Usar `citext` si se requiere insensibilidad a mayúsculas

## Reglas comunes para todos los motores

- No usar nombres de tablas o campos con acentos, espacios ni mayúsculas
- Usar `snake_case` para nombres de tablas y columnas
- Añadir comentarios descriptivos si el sistema lo permite
- Usar claves externas (`FOREIGN KEY`) para mantener integridad relacional
- Evitar `NULL` innecesarios en campos críticos
- No usar TIMESTAMP usar preferiblemente DateTime

## Recomendaciones de seguridad

- Nunca usar el usuario `root` en producción
- Crear usuarios con privilegios mínimos necesarios
- Hacer copias de seguridad periódicas
- No exponer el puerto 3306/5432 directamente sin firewall o VPN

## Compatibilidad

- Asegurar que el collation y charset sean compatibles entre todas las tablas si hay joins
- En plugins de WordPress, usar:

```php
global $wpdb;
$charset_collate = $wpdb->get_charset_collate();
```
