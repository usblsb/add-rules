# python_formatting.md
Regla: Formato de Código Python con Black

## Objetivo

Todo el código Python debe seguir el formateo automático con **Black**, asegurando coherencia entre el estilo de los desarrolladores y el código generado por IA (como ChatGPT o GitHub Copilot).

## Configuración actual de `black`

```toml
[tool.black]
line-length = 88
target-version = ['py311']
skip-string-normalization = false
skip-magic-trailing-comma = false
preview = true
