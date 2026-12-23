import dotenv from 'dotenv';
dotenv.config();


import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import indexRouter from "./routes/index.js";
import { errorHandler } from "./middleware/error-handler.js";
import { auth } from './middleware/auth.js';
import { createUser, login } from "./controllers/users.js"
import { signinLimiter, signupLimiter } from './middleware/rateLimiter.js';

const app = express();
const mongoUri = process.env.MONGO_URI!
const PORT = process.env.PORT || 3001;

app.set('trust proxy', 1);

app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));

mongoose
 .connect(mongoUri, { maxPoolSize: 10 })
 .then(() => console.warn("Conectado a MongoDB"))
 .catch((err) => console.error("Error de conexión", err));

app.use(express.json());
app.get('/health', (_req, res) => {
  res.status(200).json({
    success: true,
    data: { status: 'ok' },
    error: null,
  });
});
app.post("/signup", signupLimiter, createUser);
app.post("/signin", signinLimiter, login);
app.use(auth, indexRouter);
app.use((req, res) => {
  res.status(404).json({ "message": "Recurso solicitado no encontrado" });
});
app.use(errorHandler);

app.listen(PORT, () => {
  console.warn(`Servidor ejecutándose en el puerto ${PORT}`);
});

