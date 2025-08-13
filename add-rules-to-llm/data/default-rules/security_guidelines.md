# security_guidelines.md

Guía de buenas prácticas de seguridad para proyectos Flask, PHP, WordPress y microcontroladores web.

## Seguridad en el Backend

- Validar y sanitizar todas las entradas del usuario, tanto en frontend como en backend.
- Utilizar parámetros preparados en consultas SQL para prevenir inyecciones:

```
# Python con SQLite / MySQL
cursor.execute("SELECT * FROM users WHERE email = ?", (email,))

# PHP con PDO
$stmt = $pdo->prepare('SELECT * FROM users WHERE email = :email');
$stmt->execute(['email' => $email]);
```

- Implementar protección CSRF en formularios.
  - En Flask: usar Flask-WTF con `{% csrf_token %}`
  - En PHP: tokens únicos generados por sesión y verificados
- Configurar correctamente las reglas CORS:

```
# Flask con flask-cors
from flask_cors import CORS
CORS(app, resources={r"/api/*": {"origins": "https://tudominio.com"}})
```

- Aplicar limitación de peticiones (Rate Limiting):

```
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address
limiter = Limiter(app, key_func=get_remote_address)
```

- Usar hashing de contraseñas con algoritmos seguros (`bcrypt`, `argon2`)
- Implementar autorización basada en roles (RBAC) o listas de control de acceso (ACL)
- Verificar el origen de todas las peticiones POST sensibles

## Contraseñas y Tokens

- Usar hash seguro para contraseñas:

```
import bcrypt
hashed = bcrypt.hashpw(password.encode(), bcrypt.gensalt())
```

- Tokens JWT deben tener firma segura (HMAC, RSA) y expiración corta.
- Nunca almacenar contraseñas en texto plano.
- Nunca enviar tokens por URL, solo en cabeceras:

```
Authorization: Bearer <token>
```

- Cifrar datos sensibles como emails, claves API, identificadores

## Seguridad en el Frontend

- Escapar todas las variables antes de mostrarlas en el HTML:

```
{{ variable | e }}
```

- No usar `innerHTML` con contenido dinámico proveniente del usuario.
- Incluir una política CSP (Content Security Policy) estricta:

```
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self';">
```

- No incluir variables de entorno ni claves API en archivos JavaScript públicos.
- Deshabilitar el autocompletado en campos sensibles:

```
<input type="password" autocomplete="off">
```

## Subida y gestión de archivos

- Validar extensión y tipo MIME de archivos subidos
- Limpiar y renombrar archivos:

```
from werkzeug.utils import secure_filename
filename = secure_filename(file.filename)
```

- Calcular hash para verificar integridad:

```
import hashlib
hash_md5 = hashlib.md5(file.read()).hexdigest()
```

- No permitir ejecución de archivos subidos. Guardar en un directorio estático no ejecutable (`/static/uploads/`)
- Limitar el tamaño máximo de archivos (recomendado < 10MB)

## Cookies y sesiones

- Usar cookies seguras y protegidas:

```
response.set_cookie(
  "session", value,
  httponly=True,
  secure=True,
  samesite="Strict"
)
```

- Regenerar el ID de sesión al iniciar sesión:

```
session.clear()
session['user_id'] = user.id
```

- Invalidar la sesión en logout con `session.clear()`
- Almacenar la sesión cifrada si se guarda en base de datos

## Conexiones seguras

- Redirigir automáticamente HTTP a HTTPS:

```
@app.before_request
def redirect_https():
    if not request.is_secure:
        return redirect(request.url.replace("http://", "https://"))
```

- Activar cabecera Strict-Transport-Security (HSTS):

```
Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
```

- No permitir contenido mixto (evitar scripts http en páginas https)
- Usar certificados válidos y mantenerlos actualizados (Let's Encrypt)

## Ciclo de vida del software seguro

- Escanear dependencias automáticamente:

```
pip-audit
npm audit
composer audit
```

- Activar Dependabot o similar para actualizaciones automáticas.
- Tener backups regulares y probar restauraciones.
- Activar modo de mantenimiento con autenticación durante despliegues.

## Auditoría y monitoreo

- Registrar eventos de seguridad críticos:
  - Login
  - Cambios de contraseña
  - Fallos de autenticación

- Activar alertas ante anomalías (fallos consecutivos, accesos raros)
- Usar rotación de logs y cifrado si se almacenan externamente

## Recomendaciones Finales

- Nunca confiar en el cliente. Validar siempre en el servidor.
- Auditar el código antes de subir a producción.
- Si tienes que elegir una sola medida: usar HTTPS + validación estricta + hashing de contraseñas.
