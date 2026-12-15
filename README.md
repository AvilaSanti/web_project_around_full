# Alrededor de los EE.UU. (Full-Stack: React + TypeScript + Express)

## Descripción

Aplicación web full-stack interactiva de **Alrededor de los EE.UU.** que integra un frontend moderno construido con **React, TypeScript y Vite** junto con un backend propio desarrollado en **Node.js y Express**.

En esta etapa del proyecto, la aplicación incorpora un sistema completo de **registro, inicio de sesión, rutas protegidas y persistencia de sesión**, conectando la gestión de usuarios con la API de autenticación de TripleTen y consumiendo los datos de perfiles y tarjetas directamente desde el servidor local del proyecto (`http://localhost:3001`).

---

## Tecnologías y Herramientas Utilizadas

### Frontend (`client/`)

- **React 19** y **TypeScript** para una interfaz modular con tipado estricto.
- **React Router DOM** para la navegación entre rutas públicas (`/signin`, `/signup`) y rutas protegidas (`/`).
- **Context API (`CurrentUserContext`)** para la gestión global de los datos del usuario autenticado.
- **Vite** como entorno de desarrollo rápido y empaquetador (puerto `3000`).
- **CSS BEM (Block Element Modifier)** para la arquitectura y modularidad de estilos.

### Backend (`server/`)

- **Node.js** y **Express** para la creación de la API RESTful (puerto `3001`).
- **CORS** configurado para permitir peticiones seguras desde el origen del frontend (`http://localhost:3000`).

---

## Características Implementadas

1. **Arquitectura Full-Stack (`client/` y `server/`):**
   - Repositorio unificado con scripts centralizados en la raíz para instalar dependencias y ejecutar simultáneamente el servidor API (`http://localhost:3001`) y la aplicación cliente (`http://localhost:3000`).

2. **Sistema de Autenticación y Rutas Protegidas:**
   - **Registro e Inicio de Sesión (`Register`, `Login`):** Formularios controlados integrados con `client/src/utils/auth.ts` y gestionados centralmente desde `App.tsx`.
   - **Persistencia de Sesión:** Almacenamiento seguro del token JWT en `localStorage` y verificación automática mediante el endpoint `/users/me` al recargar la página.
   - **Protección de Rutas (`ProtectedRoute`):** Redirección automática a `/signin` para usuarios no autenticados que intenten acceder a `/`, y redirección a `/` para usuarios con sesión activa que visiten `/signin` o `/signup`.
   - **Notificaciones Modales (`InfoTooltip`):** Ventana emergente de retroalimentación visual para confirmar registros exitosos o alertar errores durante la autenticación.
   - **Cabecera Dinámica (`Header`):** Adapta su navegación según el estado de sesión, mostrando enlaces de acceso para visitantes o el correo electrónico del usuario y opción de cierre de sesión cuando está autenticado.

3. **Gestión de Perfil y Tarjetas con API Propia (`http://localhost:3001`):**
   - Obtención inicial de datos del usuario y tarjetas desde la base de datos del servidor local mediante `client/src/utils/api.ts`.
   - Edición de información de perfil (`EditProfile`) y actualización de foto de avatar (`EditAvatar`).
   - Creación de nuevas tarjetas (`NewCard`), interacción de «Me gusta» en tiempo real y eliminación de tarjetas propias con actualización inmutable del estado local.

---

## 📦 Instalación y Scripts Disponibles

Desde la **raíz del repositorio**, ejecuta los siguientes comandos en la terminal:

1. **Instalar todas las dependencias** (raíz, `client/` y `server/`):

   ```bash
   npm run install:all
   ```

2. **Iniciar el servidor backend (API Express)** en `http://localhost:3001`:

   ```bash
   npm run dev:server
   ```

3. **Iniciar la aplicación frontend (React + Vite)** en `http://localhost:3000` (en una segunda terminal):
   ```bash
   npm run dev:client
   ```

---

## 📂 Estructura del Proyecto

```text
web_project_around_full/
├── client/                     # Aplicación Frontend (React + TypeScript + Vite)
│   ├── index.html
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
│       ├── utils/
│       │   ├── api.ts          # Peticiones a la API del servidor (localhost:3001)
│       │   └── auth.ts         # Peticiones de registro, login y validación de token
│       ├── App.tsx
│       ├── index.css
│       └── main.tsx
├── server/                     # API Backend (Node.js + Express)
├── .gitignore
├── package.json                # Scripts globales del proyecto
└── README.md
```
