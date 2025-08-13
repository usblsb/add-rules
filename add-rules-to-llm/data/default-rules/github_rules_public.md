# github_rules_public.md - Reglas para Repositorios Públicos

## 0. Propósito
Normas para mantener la calidad, seguridad y profesionalidad en repositorios **públicos** de GitHub.

---

## 1. Estructura del Repositorio
- Organización idéntica a los repos privados.
- Mantener carpetas `/src`, `/tests`, `/docs`, `/assets`.
- Incluir siempre:
  - `README.md` claro y profesional.
  - `LICENSE` (pública, ej. MIT, GPL).
  - `CODE_OF_CONDUCT.md` y `CONTRIBUTING.md`.

---

## 2. Branching y Pull Requests
- Rama principal: `main`.
- Evitar commits directos a `main` en proyectos colaborativos.
- PR con:
  - Descripción clara.
  - Issue relacionado.
  - Checklist de cambios.
- Plantilla de PR idéntica a repos privados, con sección extra de **impacto público**:

```md
## Impacto Público
[Describe si el cambio afecta documentación pública, API o usuarios]
```

---

## 3. Commits
- Commits Convencionales en español.
- Descripción clara, preferiblemente con referencia a Issues.

---

## 4. Seguridad
- `.env` y archivos sensibles **nunca** deben subirse.
- Revisar dependencias antes de publicar.
- Escaneo activo de dependencias en GitHub.

---

## 5. Versionado y Releases
- Versionado semántico.
- Releases con changelog y notas claras.
- Tag desde CLI o GitHub Releases.

---

## 6. Automatización
- GitHub Actions para:
  - Tests y linters en PR.
  - Generación automática de changelogs.
- En el futuro: despliegues CI/CD para entornos de staging y producción.

---

## 7. Documentación
- `README.md` con:
  - Introducción y objetivo del proyecto.
  - Instalación y configuración.
  - Ejemplos de uso.
  - Contribución y contacto.
  - Licencia.
- Carpeta `/docs` para guías y API.
- Badges visibles al inicio del `README`.

---

## 8. Política de Colaboradores
- Contribuciones mediante PR revisados.
- Uso de Issues para proponer mejoras o reportar bugs.
