# Tripleten: Alrededor de los EE. UU. (Backend - Express, TypeScript & MongoDB)

## 📌 Descripción del Proyecto

Este proyecto consiste en el desarrollo del backend para la aplicación web **Alrededor de los EE. UU.** mediante la creación de un servidor propio utilizando **Node.js**, **Express**, **TypeScript** y **MongoDB**.

El objetivo principal es construir una API REST robusta conectada a una base de datos NoSQL que permita crear, consultar, actualizar y eliminar información de usuarios y tarjetas, organizando la lógica mediante una arquitectura modular de modelos, controladores, rutas y middlewares con validación de esquemas y manejo centralizado de errores HTTP.

---

## 🚀 Funcionalidades Principales

La API cuenta con las siguientes capacidades implementadas:

- **Gestión Completa de Usuarios:**
  - Creación de nuevos usuarios (`POST /users`).
  - Obtención del listado completo de usuarios (`GET /users`).
  - Búsqueda de un usuario específico por su ID (`GET /users/:id`).
  - Obtención de la información del usuario actual (`GET /users/me`).
  - Actualización del perfil (`PATCH /users/me`) y del avatar (`PATCH /users/me/avatar`) del usuario actual.
- **Gestión Completa de Tarjetas:**
  - Creación de nuevas tarjetas asociadas automáticamente al usuario autenticado (`POST /cards`).
  - Obtención de todas las tarjetas con cálculo dinámico de `isLiked` (`GET /cards`).
  - Eliminación de tarjetas por ID (`DELETE /cards/:id`).
  - Gestión de "me gusta" (`PUT /cards/:id/likes` y `DELETE /cards/:id/likes`) utilizando operadores atómicos de MongoDB (`$addToSet` y `$pull`).
- **Persistencia en Base de Datos:** Almacenamiento y consulta de datos en **MongoDB** (`mongodb://127.0.0.1:27017/aroundb`) mediante esquemas y modelos de **Mongoose**.
- **Validación de Datos:** Validación estricta de longitud de cadenas (2 a 30 caracteres) y verificación de URLs válidas mediante expresiones regulares en enlaces de tarjetas y avatares.
- **Autorización Temporal:** Middleware global en `app.ts` que inyecta el identificador del usuario (`req.user._id`) en cada solicitud.
- **Manejo Centralizado de Errores:** Middleware dedicado (`errorHandler`) que intercepta y clasifica errores de validación y formato (`ValidationError`, `CastError` → HTTP `400`), recursos no encontrados (`404`) y fallos internos del servidor (`500`).

---

## 🛠️ Tecnologías y Técnicas Utilizadas

El desarrollo del servidor se construyó empleando el siguiente ecosistema de herramientas:

- **Node.js:** Entorno de ejecución de JavaScript en el lado del servidor.
- **Express.js:** Framework para la configuración del servidor, middlewares y enrutamiento de la API REST.
- **TypeScript:** Lenguaje base para proporcionar tipado estático estricto y extensión de tipos de Express (`Request.user`).
- **MongoDB & Mongoose:** Base de datos orientada a documentos y ODM para el modelado de esquemas, validaciones y consultas.
- **JavaScript ES Modules:** Sistema nativo moderno para la importación y exportación de módulos.
- **ESLint & Prettier:** Herramientas automatizadas para el análisis estático de calidad y consistencia de estilos de código.
- **EditorConfig:** Configuración estandarizada para mantener un formato de escritura uniforme entre editores de código.

### Técnicas Implementadas

- Modelado de datos relacionales mediante referencias (`ObjectId` con `ref: "User"`) en Mongoose.
- Validación personalizada de esquemas con expresiones regulares y ejecución de validadores en actualizaciones (`runValidators: true`).
- Uso de operadores atómicos de actualización en MongoDB (`$addToSet` y `$pull`) para evitar duplicados en los likes.
- Manejo centralizado de errores asíncronos y códigos de estado HTTP (`200`, `201`, `400`, `404`, `500`).

---

## 📂 Estructura del Proyecto

El código fuente y los recursos del servidor se encuentran organizados bajo la siguiente estructura modular:

```text
web_project_around_express/
├── screenshots/
│   ├── get-cards-response.png
│   ├── get-user-by-id-error.png
│   ├── get-user-by-id-response.png
│   ├── get-users-response.png
│   └── global-404-error.png
├── src/
│   ├── controllers/
│   │   ├── cards.ts
│   │   └── users.ts
│   ├── middleware/
│   │   └── error-handler.ts
│   ├── models/
│   │   ├── card.ts
│   │   └── user.ts
│   ├── routes/
│   │   ├── cards.ts
│   │   ├── index.ts
│   │   └── users.ts
│   ├── types/
│   │   └── express/
│   │       └── index.d.ts
│   └── app.ts
├── .editorconfig
├── .gitignore
├── eslint.config.js
├── package.json
├── README.md
└── tsconfig.json
```

---

## 🔌 Endpoints de la API

### Usuarios (`/users`)

| Método  | Ruta               | Descripción                                              |
| :------ | :----------------- | :------------------------------------------------------- |
| `GET`   | `/users`           | Obtiene todos los usuarios registrados.                  |
| `GET`   | `/users/me`        | Obtiene la información del usuario actual.               |
| `GET`   | `/users/:id`       | Obtiene un usuario por su ID.                            |
| `POST`  | `/users`           | Crea un nuevo usuario (`name`, `about`, `avatar`).       |
| `PATCH` | `/users/me`        | Actualiza el nombre y la descripción del usuario actual. |
| `PATCH` | `/users/me/avatar` | Actualiza el avatar del usuario actual.                  |

### Tarjetas (`/cards`)

| Método   | Ruta               | Descripción                              |
| :------- | :----------------- | :--------------------------------------- |
| `GET`    | `/cards`           | Obtiene todas las tarjetas disponibles.  |
| `POST`   | `/cards`           | Crea una nueva tarjeta (`name`, `link`). |
| `DELETE` | `/cards/:id`       | Elimina una tarjeta por su ID.           |
| `PUT`    | `/cards/:id/likes` | Añade un "me gusta" a la tarjeta.        |
| `DELETE` | `/cards/:id/likes` | Elimina el "me gusta" de la tarjeta.     |

---

## 🖼️ Capturas de Pantalla

### Obtención de Usuarios (`GET /users`)

![Respuesta JSON de todos los usuarios](./screenshots/get-users-response.png)

### Obtención de Tarjetas (`GET /cards`)

![Respuesta JSON de todas las tarjetas](./screenshots/get-cards-response.png)

### Búsqueda de Usuario por ID (`GET /users/:id`)

#### Caso Exitoso (ID Encontrado)

![Respuesta JSON de usuario por ID](./screenshots/get-user-by-id-response.png)

#### Caso de Error (ID No Encontrado - HTTP 404)

![Respuesta de error ID de usuario no encontrado](./screenshots/get-user-by-id-error.png)

### Manejo de Rutas Inexistentes (Error Global 404)

![Respuesta de error recurso solicitado no encontrado](./screenshots/global-404-error.png)
