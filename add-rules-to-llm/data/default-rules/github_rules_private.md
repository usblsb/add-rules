# github_rules_private.md - Reglas para Repositorios Privados

## 0. Propósito
Este documento establece las normas internas para trabajar con **repositorios privados** en GitHub, asegurando coherencia, seguridad y mantenibilidad.

---

## 1. Estructura del Repositorio
- Usar múltiples repositorios para separar módulos o proyectos.
- Mantener carpetas organizadas: `/src`, `/tests`, `/docs`, `/scripts`.
- Incluir siempre un `README.md` y un archivo `LICENSE` (aunque sea privado).

---

## 2. Branching y Pull Requests
- Ramas principales: `main`.
- No commits directos a `main` cuando haya colaboradores, usar Pull Requests.
- Los PR deben incluir:
  - **Descripción clara** de los cambios.
  - **Issue relacionado** (si aplica).
  - **Checklist** de verificación.
- Plantilla recomendada (`.github/pull_request_template.md`):

```md
## Descripción
[Explica brevemente los cambios realizados]

## Issue relacionado
Closes #[Número del Issue]

## Checklist
- [ ] Código probado localmente
- [ ] No rompe compatibilidad existente
- [ ] Documentación actualizada
```

---

## 3. Commits
- Seguir **Commits Convencionales** en español:
  - `feat:` Nueva funcionalidad.
  - `fix:` Corrección de errores.
  - `docs:` Cambios en documentación.
  - `refactor:` Mejoras internas sin cambiar funcionalidad.
- Mensajes claros y sin límite de longitud estricta.

---

## 4. Seguridad
- Bloquear `.env`, claves, dumps SQL y archivos sensibles en `.gitignore`.
- Usar GitHub Secrets para credenciales.
- Activar escaneo de dependencias (Dependabot, npm audit, pip-audit).

---

## 5. Versionado y Releases
- Usar versionado semántico: `vMAJOR.MINOR.PATCH`.
- Incluir changelog en cada release.
- Taggear versiones desde CLI o interfaz web.

---

## 6. Automatización
- Configurar GitHub Actions para ejecutar **tests y linters** en cada PR.
- En el futuro: integrar despliegues automáticos y auditoría de seguridad.

---

## 7. Documentación
- Formato estándar para `README.md`:
  - Descripción del proyecto.
  - Instalación y configuración.
  - Uso básico.
  - Licencia.
- Usar carpeta `/docs` para guías avanzadas.
- Incluir badges relevantes (estado de build, cobertura, licencia).

---

## 8. Política de Colaboradores
- Acceso por invitación con permisos mínimos necesarios.
- Revisar accesos trimestralmente.
