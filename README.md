# Congreso Veterinario Felino IVEC 2027

Sitio oficial del Congreso Veterinario Felino IVEC 2027, realizado en Barquisimeto, Venezuela los días 25 y 26 de febrero de 2027.

El proyecto incluye una landing page informativa, inscripción en línea y procesamiento de pagos mediante Bold. El frontend está desarrollado con React y TanStack Start, mientras que la API de pagos utiliza PHP y MySQL.

## Contenido del sitio

- Información general del congreso y ponentes internacionales
- Agenda, sedes y lugares cercanos
- Programa científico y actividades especiales
- Precios y panel de inscripción
- Patrocinadores y premios
- Preguntas frecuentes
- Política de tratamiento de datos
- Botón de contacto mediante WhatsApp

## Tecnologías

### Frontend

- React 19
- TanStack Start y TanStack Router
- Vite 8
- TypeScript
- Tailwind CSS 4
- Radix UI
- Vitest y Testing Library

### API y pagos

- PHP 8.4 o superior
- MySQL mediante PDO
- Bold Checkout
- Webhooks firmados
- `mail()` para confirmaciones por correo

## Estructura

```text
.
├── api/
│   ├── config/
│   │   ├── database.php       # conexión PDO a MySQL
│   │   └── runtime.php       # validación de la versión PHP
│   ├── payments/
│   │   ├── create-intent.php # crea el registro y el pago Bold
│   │   └── status.php        # consulta el estado de pago
│   ├── webhooks/
│   │   └── bold.php          # procesa eventos firmados de Bold
│   └── database.sql          # esquema de registros
├── public/                   # recursos públicos
├── src/
│   ├── assets/               # imágenes y videos
│   ├── components/           # secciones y componentes reutilizables
│   ├── hooks/
│   ├── routes/
│   ├── main.tsx
│   └── router.tsx
├── .env.example
├── package.json
├── vite.config.ts
└── dist/                     # build generado
```

## Requisitos

- Node.js 20.19 o superior
- npm
- PHP 8.4 o superior
- Extensiones PHP `pdo_mysql` y `json`
- MySQL o MariaDB compatible
- Cuenta y credenciales de Bold
- Hosting con soporte HTTPS para producción

## Instalación local

1. Clona el repositorio:

```bash
git clone https://github.com/davidvalencia167/congreso-felino.git
cd congreso-felino
```

2. Instala las dependencias:

```bash
npm install
```

3. Crea el archivo de entorno:

```bash
cp .env.example .env
```

4. Completa las variables necesarias.

5. Inicia el servidor de desarrollo:

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`.

## Variables de entorno

### Variables de la API PHP

Estas variables deben configurarse en el servidor PHP, no dentro del código del frontend:

```env
BOLD_IDENTITY_KEY=""
BOLD_SECRET_KEY=""
USD_TO_COP="4000"

MYSQL_HOST="localhost"
MYSQL_PORT="3306"
MYSQL_DATABASE=""
MYSQL_USER=""
MYSQL_PASSWORD=""

CORS_ORIGIN="https://tu-dominio.com"
MAIL_FROM="no-reply@tu-dominio.com"
```

### Variable del frontend

```env
VITE_PAYMENT_API_URL=""
```

- Déjala vacía si el frontend y `api/` están en el mismo dominio.
- Si la API está separada, usa el dominio completo sin barra final, por ejemplo `https://api.tu-dominio.com`.
- Esta variable debe definirse antes de ejecutar el build.

## Scripts

```bash
npm run dev             # servidor de desarrollo en el puerto 3000
npm run generate-routes # regenera las rutas de TanStack Router
npm run build           # genera el build de producción
npm run preview         # sirve el build generado localmente
npm run test            # ejecuta las pruebas con Vitest
npm run lint            # ejecuta ESLint
npm run format          # formatea el proyecto y corrige ESLint
npm run check           # verifica el formato con Prettier
npm run deploy          # ejecuta el build de producción
```

## Base de datos

Importa el esquema incluido en `api/database.sql` desde phpMyAdmin o la consola de MySQL:

```sql
SOURCE api/database.sql;
```

La tabla `registrations` almacena:

- Plan seleccionado
- Datos del participante
- Referencia de pago
- Valor en USD
- Estado y transacción proporcionada por Bold
- Fechas de creación y actualización

## API de pagos

### Crear intención de pago

```text
POST /api/payments/create-intent.php
```

Cuerpo JSON:

```json
{
  "plan": "Estudiante",
  "fullName": "Nombre del participante",
  "email": "correo@ejemplo.com"
}
```

Planes admitidos:

| Plan               |   Valor |
| ------------------ | ------: |
| Estudiante         |  USD 60 |
| Médico Veterinario | USD 100 |
| Muestra Comercial  | USD 150 |

El servidor convierte el valor a COP usando `USD_TO_COP`, genera una referencia única y crea la firma de integridad necesaria para Bold Checkout.

### Consultar estado

```text
GET /api/payments/status.php?reference=IVEC-XXXXXX-XXXXXX
```

Estados posibles:

- `pending`: pago pendiente
- `paid`: pago aprobado
- `failed`: pago rechazado o fallido

## Webhook de Bold

Configura en Bold la URL pública del webhook:

```text
https://api.tu-dominio.com/webhooks/bold.php
```

El webhook valida la firma `X-Bold-Signature`, busca el registro por referencia y actualiza el estado y el identificador de transacción. Cuando el pago pasa a `paid`, intenta enviar una confirmación al correo registrado.

## Despliegue

### Frontend

1. Configura `VITE_PAYMENT_API_URL` si la API está en otro dominio.
2. Ejecuta:

```bash
npm run build
```

3. Sube el contenido de `dist/` al hosting del sitio.

### API PHP

1. Selecciona PHP 8.4 o superior en el panel de hosting.
2. Sube la carpeta `api/` a un dominio o subdominio HTTPS.
3. Importa `api/database.sql`.
4. Configura las variables de entorno de PHP y MySQL.
5. Usa HTTPS y define `CORS_ORIGIN` con el origen exacto del frontend.
6. Registra el webhook HTTPS en Bold.

La API requiere que la aplicación PHP tenga acceso a PDO MySQL y devuelve un estado `503` si se ejecuta con una versión anterior a PHP 8.4.

## Desarrollo y mantenimiento

- Las secciones principales están dentro de `src/components/`.
- Las rutas públicas están en `src/routes/`.
- Los recursos de sección se encuentran en `src/assets/`.
- Mantén actualizados los metadatos, el favicon y el sitemap al modificar datos generales del evento.
- No publiques claves privadas de Bold ni contraseñas de MySQL en archivos versionados.

## Licencia

Este proyecto es de uso interno para la operación del Congreso Veterinario Felino y no incluye una licencia pública de distribución o modificación.
