# alembic_guidelines.md

Reglas y directrices para el uso de Alembic en proyectos de Juan Luis Martel (electronica.school)

## Prefijos y Convenciones

- Todos los archivos de migración deben seguir el formato: `{revision_id}_{descripcion_clara}.py`
  - Ejemplo: `4237276befd8_cambiar_timestamp_a_datetime_y_forzar_.py`
- Mensajes de migración descriptivos en español
  - Ejemplo: `flask db migrate -m "cambiar_timestamp_a_datetime_y_forzar_onupdate"`
- Usar prefijo `els_` para nombres de tablas en migraciones
  - Ejemplo: `els_db_lecciones`, `els_llm_models`

## Directrices de Migración

- **Siempre revisar** el archivo de migración generado antes de aplicarlo
- **Hacer backup** de la base de datos antes de `flask db upgrade` en producción
- **Probar migraciones** en entorno de desarrollo primero
- **No editar** migraciones ya aplicadas, crear nuevas en su lugar
- **Usar mensajes descriptivos** que expliquen claramente los cambios

## ⚠️ ADVERTENCIAS CRÍTICAS PARA MySQL

### Funcionalidades ON UPDATE

**IMPORTANTE**: Alembic tiene limitaciones conocidas con funcionalidades específicas de MySQL como `ON UPDATE CURRENT_TIMESTAMP`. 

**ANTES de aplicar migraciones que involucren:**
- Campos con `onupdate=db.func.current_timestamp()`
- Cambios en `server_default` con funciones de tiempo
- Modificaciones de `TIMESTAMP` a `DateTime`

**DEBES:**
1. ✅ **Revisar manualmente** el archivo de migración generado
2. ✅ **Verificar en MySQL** que la cláusula `ON UPDATE CURRENT_TIMESTAMP` esté presente
3. ✅ **Solicitar al usuario Aplicar cambios manuales** en MySQL si Alembic no los detecta correctamente
4. ✅ **Probar la funcionalidad** actualizando registros después de la migración

### Comandos de Verificación Manual

```sql
-- Verificar estructura de tabla en MySQL
DESCRIBE nombre_tabla;

-- Ver definición completa de tabla
SHOW CREATE TABLE nombre_tabla;

-- Aplicar ON UPDATE manualmente si es necesario
ALTER TABLE nombre_tabla MODIFY COLUMN fecha_actualizacion 
DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP;
```

## Flujo de Trabajo Recomendado

1. **Modificar modelos** en SQLAlchemy
2. **Generar migración**: `flask db migrate -m "descripcion_clara"`
3. **⚠️ REVISAR ARCHIVO** de migración generado
4. **⚠️ VERIFICAR** funcionalidades específicas de MySQL
5. **Aplicar migración**: `flask db upgrade`
6. **⚠️ VERIFICAR MANUALMENTE** en MySQL
7. **Probar funcionalidad** en la aplicación

## Casos Especiales que Requieren Revisión Manual

- **Cambios de tipo de datos**: `TIMESTAMP` ↔ `DateTime`
- **Funcionalidades ON UPDATE**: Siempre verificar manualmente
- **Índices complejos**: Revisar sintaxis específica de MySQL
- **Restricciones de clave foránea**: Verificar nombres y comportamiento
- **Campos con valores por defecto complejos**: Funciones de fecha/hora

## Comandos Útiles

```bash
# Generar migración
flask db migrate -m "descripcion_en_español"

# Aplicar migración
flask db upgrade

# Ver historial de migraciones
flask db history

# Ver migración actual
flask db current

# Revertir migración (usar con precaución)
flask db downgrade

# Marcar estado actual sin aplicar cambios
flask db stamp head
```

## Estructura de Archivos

- **migrations/versions/**: Archivos de migración individuales
- **migrations/env.py**: Configuración del entorno Alembic
- **migrations/alembic.ini**: Configuración principal de Alembic

## Buenas Prácticas

- **Commits atómicos**: Una migración = un commit
- **Mensajes claros**: Explicar qué cambia y por qué
- **Documentar cambios complejos**: Añadir comentarios en el código de migración
- **Mantener orden**: No saltar versiones de migración
- **Backup regular**: Especialmente antes de cambios estructurales importantes

## Resolución de Problemas Comunes

### Error: "Target database is not up to date"
```bash
flask db stamp head
```

### Error: "Can't locate revision identified by"
```bash
flask db history
flask db stamp {revision_id}
```

### Funcionalidad ON UPDATE no funciona
1. Verificar en MySQL: `SHOW CREATE TABLE nombre_tabla;`
2. Aplicar manualmente si es necesario
3. Documentar el cambio manual

## ⚠️ RECORDATORIO FINAL

**SIEMPRE** verificar manualmente en MySQL después de aplicar migraciones que involucren:
- Funcionalidades `ON UPDATE`
- Cambios de tipos de datos temporales
- Valores por defecto con funciones

Alembic es una herramienta poderosa, pero MySQL tiene particularidades que requieren verificación manual para garantizar el comportamiento esperado.

---

**Autor**: Juan Luis Martel (electronica.school)  
**Última actualización**: Agosto 2025