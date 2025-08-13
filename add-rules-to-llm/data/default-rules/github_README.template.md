# github_README.template.md
Este documento describe las normas a seguir y cosas a ser incluidas en caso de que sean usadas dentro del README.md

# 🚀 {{PROJECT_NAME}}

> **Resumen**: {{ONE_LINER}}  
> App web en **Flask** con integración **LangChain** (OpenAI, Anthropic, Google, Qwen, DeepSeek), **HTMX**, **Tailwind CSS (CDN)** y **MySQL**. Plantilla base lista para producción ligera.

---

## 🏷️ Badges

<!-- Estado del build, cobertura y licencia (ajusta las URLs a tu repo) -->
![Build](https://img.shields.io/github/actions/workflow/status/{{GITHUB_USER}}/{{REPO_NAME}}/ci.yml?style=for-the-badge)
![Coverage](https://img.shields.io/badge/coverage-{{COVERAGE}}%25-brightgreen?style=for-the-badge)
![License](https://img.shields.io/badge/license-MIT-blue?style=for-the-badge)

<!-- Tecnologías principales (skillicons) -->
[![Stack](https://skillicons.dev/icons?i=python,flask,fastapi,php,wordpress,html,css,js,tailwind,mysql,arduino,raspberrypi,git,github,linux&perline=9)](https://skillicons.dev)

---

## ✨ Características

- **Flask 3 + SQLAlchemy 2 + Jinja2**
- **HTMX** para interacciones sin SPAs ni JS pesado
- **Tailwind CSS (CDN)** para UI moderna
- **LangChain** + múltiples proveedores LLM (OpenAI, Anthropic, Google, Qwen, DeepSeek)
- **ElevenLabs TTS** opcional
- Configuración por **.env**
- Estructura lista para **GitHub Actions** (tests/linters/build)
- Scripts de desarrollo y comandos reproducibles

---

## 📦 Requisitos

- Python 3.11+ recomendado
- MySQL 8.x (utf8mb4_unicode_520_ci)
- `pip`, `venv` y **make** (opcional pero recomendado)

> Dependencias clave (extracto de `requirements.txt`):  
`Flask`, `Flask-SQLAlchemy`, `Flask-Migrate`, `LangChain*`, `SQLAlchemy`, `httpx`, `tiktoken`, `python-dotenv`, `elevenlabs`, `google-generativeai`, `beautifulsoup4`.

---

## ⚙️ Instalación (local)

```bash
git clone https://github.com/{{GITHUB_USER}}/{{REPO_NAME}}.git
cd {{REPO_NAME}}
python -m venv .venv && source .venv/bin/activate  # Windows: .venv\Scripts\activate
pip install -U pip
pip install -r requirements.txt
cp .env.example .env  # Rellena variables
flask db upgrade      # Si usas migrations
flask run
```

**Estructura recomendada**
```
{{REPO_NAME}}/
├─ app/
│  ├─ routes/
│  ├─ services/
│  ├─ models/
│  ├─ templates/        # Jinja2
│  │  └─ macros/
│  ├─ static/
│  │  ├─ css/
│  │  ├─ js/
│  │  └─ audio/
│  └─ __init__.py
├─ migrations/          # Alembic
├─ tests/
├─ requirements.txt
├─ .env.example
├─ README.md
└─ pyproject.toml / setup.cfg (opcional)
```

---

## 🔐 Variables de Entorno

> Guarda secretos en **.env** (nunca commits con claves).

| Variable | Descripción | Ejemplo |
|---|---|---|
| `FLASK_ENV` | Modo de ejecución | `development` / `production` |
| `DATABASE_URL` | Cadena SQLAlchemy | `mysql+mysqlconnector://user:pass@host/db` |
| `SECRET_KEY` | Clave Flask para sesiones | `super-secret` |
| `OPENAI_API_KEY` | Clave OpenAI | `sk-...` |
| `ANTHROPIC_API_KEY` | Clave Anthropic | `...` |
| `GOOGLE_API_KEY` | Clave Google GenAI | `...` |
| `DEEPSEEK_API_KEY` | Clave DeepSeek | `...` |
| `DASHSCOPE_API_KEY` | Clave Qwen (Alibaba) | `...` |
| `ELEVEN_API_KEY` | Clave ElevenLabs | `...` |

> Añade aquí otras (`LANGSMITH_API_KEY`, etc.).

---

## 🧪 Scripts útiles

### Makefile (opcional)
```makefile
.PHONY: install run fmt lint test cov

install:
	python -m venv .venv && . .venv/bin/activate && pip install -U pip && pip install -r requirements.txt

run:
	. .venv/bin/activate && flask run --debug

fmt:
	. .venv/bin/activate && python -m black app tests

lint:
	. .venv/bin/activate && python -m ruff check app

test:
	. .venv/bin/activate && pytest -q

cov:
	. .venv/bin/activate && pytest --cov=app --cov-report=term-missing
```

---

## 🧠 Ejemplos prácticos (Flask + HTMX)

### Endpoint Flask
```python
# app/routes/example.py
from flask import Blueprint, render_template, request
bp = Blueprint("example", __name__)

@bp.route("/toggle", methods=["POST"])
def toggle():
    new_value = request.form.get("value") == "1"
    return render_template("partials/state_badge.html", value=new_value)
```

### Parcial Jinja para HTMX
```html
<!-- templates/partials/state_badge.html -->
<span class="px-2 py-1 rounded text-white {{ 'bg-green-600' if value else 'bg-red-600' }}">
  {{ 'Sí' if value else 'No' }}
</span>
```

### Botón HTMX
```html
<button
  hx-post="/toggle"
  hx-vals='{"value":"1"}'
  hx-target="#estado"
  hx-swap="outerHTML"
  class="btn btn-primary"
>
  Cambiar estado
</button>

<div id="estado">
  {% include "partials/state_badge.html" with context %}
</div>
```

---

## 🤖 Integración LLM (LangChain)

```python
from langchain_openai import ChatOpenAI
llm = ChatOpenAI(model="gpt-4o-mini", temperature=0.2)
resp = llm.invoke("Dame un meta título de 70 caracteres para '¿Qué es la electricidad?'")
print(resp.content)
```

> Cambia proveedor con `langchain-anthropic`, `langchain-google-genai`, `langchain-deepseek` o Qwen (`dashscope`). Usa `httpx` para clientes HTTP y `httpx-sse` cuando aplique.

---

## 🗃️ Base de datos

- **MySQL 8** con `utf8mb4_unicode_520_ci`
- Migraciones con **Flask-Migrate** / Alembic
- Variables `created_at` y `updated_at` (`ON UPDATE CURRENT_TIMESTAMP()`)

---

## 🔁 Versionado y Releases

- **SemVer**: `vMAJOR.MINOR.PATCH`
- Crear tag y release con changelog (puede ser automático desde CI)
- Convencional Commits (español): `feat:`, `fix:`, `docs:`, `refactor:`…

---

## 🛡️ Seguridad

- `.env`, claves y dumps en `.gitignore`
- Revisar dependencias (Dependabot / `pip-audit`)
- No exponer secretos en logs
- CORS restringido (si procede)

---

## 🧭 Roadmap (opcional)
- [ ] Añadir CI con GitHub Actions (tests, lint, build)
- [ ] Generación automática de changelog
- [ ] Scripts de despliegue (staging/producción)

---

## 📚 Documentación

- Documentación extendida en `/docs`
- Guías rápidas en `/docs/quickstart.md`
- Endpoints y contratos en `/docs/api.md` (si aplica)

---

## 👤 Autor

**Juan Luis Martel (@USBLSB / EA8BK)**  
💼 Reparaciones electrónicas · Enseñanza online · Programación  
🌐 https://electronica.school  
🐙 https://github.com/USBLSB  
✉️ contacto@electronica.school

---

## 📝 Licencia

Este proyecto se distribuye bajo la licencia **MIT** (ajústalo según tus necesidades).
