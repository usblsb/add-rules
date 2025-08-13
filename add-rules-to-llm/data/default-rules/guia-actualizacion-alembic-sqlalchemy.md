# guia-actualizacion-alembic-sqlalchemy
## Guía de actualización de los campos del la base de datos

Documento operativo para añadir o modificar campos en las tablas MySQL usando Alembic + SQLAlchemy. Incluye rutas a ficheros clave, flujo de trabajo, cotejamiento y verificación.

### Ficheros y rutas clave
- Migraciones (Alembic): `migrations/` (contiene `alembic.ini`, `env.py`, `versions/`)
- Modelos ORM:
  - Contenido (cursos/lecciones/diapositivas): `utils/models/content_models.py`
  - Sistema LLM (modelos/prompts/campos/logs): `utils/models/llm_models.py`
  - Base SQLAlchemy y Flask-Migrate: `utils/models/base.py`
- Aplicación Flask (contexto de app): `app.py`
- Ejecución de migraciones en contexto Flask: `run_migration.py`
- Verificación rápida de esquema (opcional): `scripts/verify_schema.py`

### Cotejamiento y charset (obligatorio)
- Todas las tablas deben mantenerse con:
  - DEFAULT CHARSET: `utf8mb4`
  - COLLATE: `utf8mb4_unicode_520_ci`
- Los nuevos ENUM con acentos (p. ej. `traducción`, `análisis_sentimientos`) son válidos bajo esta colación.

### Checklist (paso a paso)
- [ ] Usar el entorno virtual e instalar dependencias si son necearias
- [ ] Crear nueva revisión de Alembic (`migrations/versions/*.py`)
- [ ] Implementar `upgrade()`/`downgrade()` (usar `batch_alter_table`)
- [ ] Forzar `ON UPDATE current_timestamp()` con SQL crudo si aplica
- [ ] Actualizar los modelos ORM con los nuevos campos y comentarios
- [ ] Ejecutar migración en contexto Flask (`run_migration.py`)
- [ ] Verificar con `SHOW CREATE TABLE` o con `scripts/verify_schema.py`
- [ ] (Opcional) Probar `downgrade -1` y re-aplicar

### Procedimiento detallado

1) Preparación si ni existe (venv y dependencias)
- Ubicación del proyecto: `/Users/Shared/generador-de-cursos`
- Recomendado:
```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

2) Crear nueva revisión Alembic
```bash
alembic -c migrations/alembic.ini revision -m "<mensaje de cambio>"
```
Se creará un archivo en `migrations/versions/` con `upgrade()` y `downgrade()`.

3) Editar la revisión
- Usar patrón seguro:
```python
from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import mysql

def upgrade():
    with op.batch_alter_table('<tabla>', schema=None) as batch_op:
        batch_op.add_column(sa.Column('<col>', sa.Text(), nullable=True, comment='...'))
        # ... más columnas ...

    # Para DATETIME con auto-update, forzar con SQL crudo
    op.execute(
        """
        ALTER TABLE <tabla>
        MODIFY COLUMN <col> DATETIME DEFAULT current_timestamp() ON UPDATE current_timestamp() COMMENT '<comentario>'
        """
    )

def downgrade():
    with op.batch_alter_table('<tabla>', schema=None) as batch_op:
        batch_op.drop_column('<col>')
        # ... revertir en orden inverso ...
```
- Tipos útiles en MySQL: `mysql.ENUM(...)`, `mysql.TINYINT(unsigned=True)`, `mysql.SMALLINT(unsigned=True)`, `sa.DECIMAL(3,2)`, `sa.JSON()`, `mysql.LONGTEXT()`.
- Notas:
  - Defaults reales en DB se definen con `server_default=sa.text('...')` (no confundir con `default` de ORM).
  - Para JSON, requiere MySQL >= 5.7. Si no, usar `TEXT` y validar en la app.

4) Actualizar los modelos ORM
- Editar el/los modelos en `utils/models/*.py` y añadir `db.Column(...)` con:
  - Tipo equivalente al de la migración
  - `comment="..."` en español, claro y útil
  - Mantener `__table_args__ = {"mysql_charset": "utf8mb4", "mysql_collate": "utf8mb4_unicode_520_ci"}`

5) Aplicar migraciones (contexto Flask)
```bash
source .venv/bin/activate
python3 run_migration.py
```
`migrations/env.py` usa el contexto de Flask; por eso no ejecutar `alembic upgrade` directo, salvo que inyectes la URL manualmente.

6) Verificar en MySQL
- Opción A (script de ayuda):
```bash
source .venv/bin/activate
python3 scripts/verify_schema.py
```
- Opción B (manual en MySQL):
```sql
SHOW CREATE TABLE <tabla_1>;
SHOW CREATE TABLE <tabla_2>;
SHOW CREATE TABLE <tabla_3>;
```
Verifica: tipos, `DEFAULT`, `ON UPDATE`, `COMMENT`, y colación/charset.

7) Rollback (si necesitas revertir el último cambio)
```bash
alembic -c migrations/alembic.ini downgrade -1
```
Corrige la revisión y vuelve a `python3 run_migration.py`.

### Mapeo de tipos recomendado (MySQL ↔ SQLAlchemy)
- TEXT ↔ `sa.Text()` (`db.Text` en modelos)
- LONGTEXT ↔ `mysql.LONGTEXT()` (`LONGTEXT` en modelos)
- BOOLEAN ↔ `sa.Boolean()` (se materializa como `TINYINT(1)` en MySQL)
- ENUM ↔ `mysql.ENUM(...)` en migración, `db.Enum(...)` en modelos
- DECIMAL(3,2) ↔ `sa.DECIMAL(3,2)`
- JSON ↔ `sa.JSON()` (`db.JSON` en modelos, requiere MySQL ≥ 5.7)
- DATETIME con auto-update ↔ crear columna como `sa.DateTime()` y luego `ALTER ... ON UPDATE current_timestamp()` vía `op.execute`

### Errores comunes y cómo resolver
- “Working outside of application context”: usa `python3 run_migration.py` (ya crea `app.app_context()`).
- `script_location` ausente en Alembic: en `migrations/alembic.ini` debe ser `script_location = migrations`.
- `ON UPDATE` no aparece en `SHOW CREATE TABLE`: añade el `ALTER TABLE ... MODIFY COLUMN ... ON UPDATE ...` en la revisión.
- Error con `JSON` en MySQL < 5.7: usa `TEXT` y valida JSON en la app.


