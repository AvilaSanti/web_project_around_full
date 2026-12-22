# TripleTen: Alrededor de los EE. UU. (Full-Stack: React, Express & MongoDB)

## 🌐 Enlaces de Despliegue

- **Frontend (Aplicación Web):** https://web-project-around-full-pi.vercel.app
- **Backend (API REST):** https://web-project-around-full-hsax.vercel.app

---

## 📌 Descripción del Proyecto

**Alrededor de los EE. UU.** es una aplicación web full-stack interactiva que permite a los usuarios registrarse, iniciar sesión y gestionar su propia galería de tarjetas fotográficas con lugares destacados, además de personalizar su perfil y dar "me gusta" a sus publicaciones.

El proyecto integra un **cliente desarrollado con React, TypeScript y Vite** conectado a una **API REST propia construida con Node.js, Express, TypeScript y MongoDB Atlas**. A diferencia de versiones anteriores que dependían de servicios externos de autenticación, toda la lógica de registro, inicio de sesión, validación de identidad mediante **JWT** y control de permisos por propietario se ejecuta directamente en el servidor propio.

---

## 🚀 Funcionalidades Principales

### 🔐 Autenticación y Seguridad

- **Registro e Inicio de Sesión Propios (`POST /signup` y `POST /signin`):** Creación de cuentas con correo electrónico único y contraseñas cifradas mediante **bcrypt** (mínimo 8 caracteres), asignando valores por defecto al perfil (`Jacques Cousteau`, `Explorador` y avatar inicial).
- **Autorización con JSON Web Tokens (JWT):** Generación de tokens firmados con vigencia de 7 días y middleware de autenticación (`Bearer <token>`) que protege todas las rutas privadas e inyecta el identificador del usuario en `req.user`.
- **Protección de Datos Sensibles:** Exclusión explícita del hash de la contraseña en todas las respuestas de la API y visibilidad del correo electrónico restringida únicamente al propietario de la cuenta.
- **Limitación de Peticiones (Rate Limiting):** Control independiente de tráfico y ventanas de tiempo en `/signup` y `/signin` para prevenir ataques de fuerza bruta y abuso de endpoints.

### 👤 Gestión de Usuarios y Tarjetas

- **Perfil de Usuario:** Consulta de datos propios (`GET /users/me`), listado de usuarios (`GET /users`, `GET /users/:id`) y actualización de nombre, descripción (`PATCH /users/me`) y foto de perfil (`PATCH /users/me/avatar`).
- **Galería Privada por Propietario (`GET /cards`):** Cada usuario visualiza exclusivamente sus propias tarjetas ordenadas de la más reciente a la más antigua, con cálculo dinámico de `isLiked`.
- **Control de Permisos en Tarjetas (`POST /cards`, `DELETE /cards/:id`):** Verificación previa de existencia (`404`) y propiedad (`403 Forbidden`) antes de permitir eliminar tarjetas o modificar sus "me gusta" (`PUT` / `DELETE /cards/:id/likes`).
- **Monitoreo de Salud (`GET /health`):** Endpoint público para verificar la disponibilidad del servidor en producción.

### 💻 Experiencia en el Frontend

- **Persistencia de Sesión:** Validación automática del token almacenado al cargar la aplicación mediante `GET /users/me` y limpieza completa del estado al cerrar sesión.
- **Interfaz Reactiva:** Gestión unificada del estado del usuario actual, ventanas modales para editar perfil/avatar, añadir tarjetas, previsualizar imágenes y confirmar eliminaciones.

---

## 🛠️ Tecnologías y Técnicas Utilizadas

### Frontend (`client/`)

- **React & TypeScript:** Construcción de componentes funcionales tipados y manejo de estado de la interfaz.
- **Vite:** Empaquetador moderno y gestión de variables de entorno (`VITE_API_URL`).
- **HTML5 & CSS3 (Metodología BEM):** Maquetación responsiva y organización modular de estilos.
- **Vercel:** Despliegue continuo con configuración de enrutamiento SPA (`vercel.json`).

### Backend (`server/`)

- **Node.js & Express.js:** Servidor HTTP modular con configuración de proxy (`trust proxy`) y CORS dinámico (`CLIENT_ORIGIN`).
- **TypeScript:** Tipado estático estricto y extensión de interfaces de Express (`Request.user`).
- **MongoDB Atlas & Mongoose:** Base de datos en la nube con límite de conexiones (`maxPoolSize`), validaciones de esquema y operadores atómicos (`$addToSet`, `$pull`).
- **bcryptjs & jsonwebtoken:** Cifrado seguro de contraseñas y firma/verificación de tokens de sesión.
- **express-rate-limit & dotenv:** Protección contra abuso de peticiones y gestión segura de variables de entorno.
- **ESLint, Prettier & EditorConfig:** Estandarización de formato y análisis estático de calidad de código.

### Técnicas Implementadas

- **Arquitectura Monorepo Full-Stack:** Separación clara entre `client/` y `server/` desplegados de forma independiente en **Vercel**.
- **Manejo Centralizado de Errores:** Middleware global (`errorHandler`) que clasifica errores de validación (`400`), credenciales inválidas (`401`), acceso denegado (`403`), recursos inexistentes (`404`), conflictos de correo duplicado (`409` / código MongoDB `11000`) y errores internos (`500`).

---

## 📂 Estructura del Proyecto

```text
web_project_around_full/
├── client/                     # Aplicación Frontend (React + TypeScript + Vite)
│   ├── src/
│   │   ├── components/         # Componentes de la interfaz (App, Main, Header, Popups, etc.)
│   │   ├── contexts/           # Contexto global del usuario actual
│   │   ├── types/              # Definiciones de tipos unificados (User, Card)
│   │   └── utils/              # Clientes HTTP para API (api.ts) y autenticación (auth.ts)
│   ├── .env.example
│   ├── package.json
│   └── vercel.json
├── server/                     # API REST Backend (Node.js + Express + TypeScript)
│   ├── src/
│   │   ├── controllers/        # Lógica de usuarios, autenticación y tarjetas
│   │   ├── middleware/         # Autenticación JWT, rate limiters y manejo de errores
│   │   ├── models/             # Esquemas de Mongoose (User, Card)
│   │   ├── routes/             # Definición de rutas (/signup, /signin, /users, /cards, /health)
│   │   ├── types/              # Extensión de tipos de Express
│   │   └── app.ts              # Configuración principal de Express y conexión a MongoDB
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
└── README.md
```

---

## 🔌 Endpoints de la API

### Públicos y Autenticación

| Método | Ruta      | Descripción                                                       |
| :----- | :-------- | :---------------------------------------------------------------- |
| `POST` | `/signup` | Registra un nuevo usuario (`email`, `password`).                  |
| `POST` | `/signin` | Autentica credenciales y devuelve el token JWT y datos de cuenta. |
| `GET`  | `/health` | Verifica el estado operativo del servidor.                        |

### Usuarios (`/users` — Requiere Token)

| Método  | Ruta               | Descripción                                              |
| :------ | :----------------- | :------------------------------------------------------- |
| `GET`   | `/users`           | Obtiene el listado de usuarios (sin hash ni correos).    |
| `GET`   | `/users/me`        | Obtiene el perfil completo del usuario autenticado.      |
| `GET`   | `/users/:id`       | Obtiene los datos públicos de un usuario por su ID.      |
| `PATCH` | `/users/me`        | Actualiza el nombre y la descripción del usuario actual. |
| `PATCH` | `/users/me/avatar` | Actualiza el avatar del usuario actual.                  |

### Tarjetas (`/cards` — Requiere Token)

| Método   | Ruta               | Descripción                                                      |
| :------- | :----------------- | :--------------------------------------------------------------- |
| `GET`    | `/cards`           | Obtiene las tarjetas del usuario autenticado (orden inverso).    |
| `POST`   | `/cards`           | Crea una nueva tarjeta asociada al usuario actual.               |
| `DELETE` | `/cards/:id`       | Elimina una tarjeta si pertenece al usuario autenticado (`403`). |
| `PUT`    | `/cards/:id/likes` | Añade un "me gusta" a una tarjeta propia.                        |
| `DELETE` | `/cards/:id/likes` | Elimina el "me gusta" de una tarjeta propia.                     |
