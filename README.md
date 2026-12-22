# Alrededor de los EE.UU. (Full-Stack: React + TypeScript + Express + MongoDB)

## 🌐 Enlaces de Despliegue

- **Frontend (Aplicación Web):** https://web-project-around-full-pi.vercel.app
- **Backend (API REST):** https://web-project-around-full-hsax.vercel.app

---

## Descripción

Aplicación web full-stack interactiva de **Alrededor de los EE.UU.** que integra un frontend moderno construido con **React, TypeScript y Vite** junto con un backend propio desarrollado en **Node.js, Express, TypeScript y MongoDB Atlas**.

En esta etapa final del proyecto, la aplicación migra completamente a un sistema de **autenticación y autorización propio** en el servidor, eliminando la dependencia de servicios externos. Incorpora registro e inicio de sesión con cifrado de contraseñas, generación y validación de **JSON Web Tokens (JWT)**, control de permisos por propietario en tarjetas, protección contra abuso de peticiones (_rate limiting_) y despliegue en producción en **Vercel**.

---

## Tecnologías y Herramientas Utilizadas

### Frontend (`client/`)

- **React 19** y **TypeScript** para una interfaz modular con tipado estricto y modelo unificado de usuario.
- **React Router DOM** para la navegación entre rutas públicas (`/signin`, `/signup`) y rutas protegidas (`/`).
- **Context API (`CurrentUserContext`)** para la gestión global de los datos del usuario autenticado.
- **Vite** como entorno de desarrollo rápido, empaquetador y gestor de variables de entorno (`VITE_API_URL`).
- **CSS BEM (Block Element Modifier)** para la arquitectura y modularidad de estilos.
- **Vercel** para el despliegue continuo del cliente con soporte de rutas SPA (`vercel.json`).

### Backend (`server/`)

- **Node.js**, **Express** y **TypeScript** para la creación de la API RESTful modular con manejo centralizado de errores.
- **MongoDB Atlas** y **Mongoose** para la persistencia en la nube con límite de conexiones (`maxPoolSize`), validaciones de esquema y operadores atómicos (`$addToSet`, `$pull`).
- **bcryptjs** y **jsonwebtoken (JWT)** para el hasheo seguro de contraseñas y firma/verificación de tokens de sesión (vigencia de 7 días).
- **express-rate-limit** para limitar las peticiones en los endpoints de autenticación (`/signup` y `/signin`).
- **CORS** y **dotenv** configurados para permitir peticiones seguras desde el origen del frontend (`CLIENT_ORIGIN`) y gestionar variables de entorno.

---

## Características Implementadas

1. **Arquitectura Full-Stack (`client/` y `server/`):**
   - Repositorio unificado con scripts centralizados en la raíz y despliegues independientes en **Vercel** conectados a **MongoDB Atlas**.

2. **Sistema de Autenticación Propio y Rutas Protegidas:**
   - **Registro e Inicio de Sesión (`POST /signup`, `POST /signin`):** Validación de credenciales, almacenamiento de contraseñas hasheadas con `bcrypt` (mínimo 8 caracteres), valores por defecto de perfil (`Jacques Cousteau`, `Explorador`) y emisión de tokens JWT.
   - **Middleware de Autorización:** Verificación de encabezados `Bearer <token>` en todas las rutas privadas e inyección del payload en `req.user`.
   - **Protección de Datos y Rate Limiting:** Exclusión del hash de contraseña en todas las respuestas, privacidad del correo electrónico por usuario y limitadores de tráfico independientes en registro e inicio de sesión.
   - **Persistencia de Sesión y Rutas en el Cliente:** Almacenamiento del token en `localStorage`, validación automática mediante `GET /users/me` al cargar la aplicación, limpieza completa al cerrar sesión, redirección con `ProtectedRoute` y notificaciones modales (`InfoTooltip`).

3. **Gestión de Perfil y Tarjetas con Control de Propiedad:**
   - **Tarjetas Privadas por Usuario (`GET /cards`):** Cada usuario visualiza exclusivamente sus propias tarjetas ordenadas de la más reciente a la más antigua.
   - **Verificación de Dueño (`DELETE /cards/:id`, `PUT/DELETE /cards/:id/likes`):** Comprobación previa de existencia (`404`) y propiedad (`403 Forbidden`) antes de eliminar tarjetas o modificar sus «Me gusta».
   - **Edición de Perfil (`PATCH /users/me`, `PATCH /users/me/avatar`):** Actualización de nombre, descripción y avatar del usuario autenticado.
   - **Endpoint de Salud (`GET /health`):** Ruta pública de monitoreo para verificar el estado operativo del servidor.

---

## 📦 Instalación y Scripts Disponibles

1. **Configurar variables de entorno:**
   - Copia `server/.env.example` a `server/.env` y define `MONGO_URI`, `JWT_SECRET`, `CLIENT_ORIGIN` y `PORT`.
   - Copia `client/.env.example` a `client/.env` y define `VITE_API_URL` (por ejemplo, `http://localhost:3001`).

2. **Instalar todas las dependencias** (raíz, `client/` y `server/`):

   ```bash
   npm run install:all
   ```

3. **Iniciar el servidor backend (API Express)** en `http://localhost:3001`:

   ```bash
   npm run dev:server
   ```

4. **Iniciar la aplicación frontend (React + Vite)** en `http://localhost:3000` (en una segunda terminal):

   ```bash
   npm run dev:client
   ```

---

## 📂 Estructura del Proyecto

```text
web_project_around_full/
├── client/                     # Aplicación Frontend (React + TypeScript + Vite)
│   ├── index.html
│   ├── .env.example
│   ├── vercel.json
│   └── src/
│       ├── blocks/             # Hojas de estilo organizadas bajo metodología BEM
│       ├── components/         # Componentes funcionales de la interfaz
│       │   ├── Card/
│       │   ├── EditAvatar/
│       │   ├── EditProfile/
│       │   ├── Footer/
│       │   ├── Header/
│       │   ├── ImagePopup/
│       │   ├── InfoTooltip/
│       │   ├── Login/
│       │   ├── Main/
│       │   ├── NewCard/
│       │   ├── Popup/
│       │   ├── ProtectedRoute/
│       │   └── Register/
│       ├── contexts/
│       │   └── CurrentUserContext.tsx
│       ├── images/             # Recursos gráficos, íconos y logotipos
│       ├── types/
│       │   └── types.ts        # Tipos unificados de usuario y tarjeta
│       ├── utils/
│       │   ├── api.ts          # Peticiones autenticadas a la API (Bearer token)
│       │   └── auth.ts         # Peticiones de registro (/signup) e inicio de sesión (/signin)
│       ├── App.tsx
│       ├── index.css
│       └── main.tsx
├── server/                     # API Backend (Node.js + Express + TypeScript)
│   ├── .env.example
│   ├── package.json
│   ├── tsconfig.json
│   └── src/
│       ├── controllers/        # Controladores de usuarios, autenticación y tarjetas
│       ├── middleware/         # Autenticación JWT, rate limiters y manejo de errores
│       ├── models/             # Esquemas de Mongoose (User, Card)
│       ├── routes/             # Rutas (/signup, /signin, /users, /cards, /health)
│       ├── types/              # Extensión de tipos de Express (Request.user)
│       └── app.ts              # Configuración principal de Express y conexión a MongoDB
├── .gitignore
├── package.json                # Scripts globales del proyecto
└── README.md
```
