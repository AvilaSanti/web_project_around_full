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
app.use(cors({ origin: "http://localhost:3000" }));
const mongoUri = process.env.MONGO_URI!
const PORT = process.env.PORT || 3001;

mongoose
 .connect(mongoUri)
 .then(() => console.log("Conectado a MongoDB"))
 .catch((err) => console.error("Error de conexión", err));

app.use(express.json());
app.post("/signup", signupLimiter, createUser);
app.post("/signin", signinLimiter, login);
app.use(auth, indexRouter);
app.use((req, res) => {
  res.status(404).json({ "message": "Recurso solicitado no encontrado" });
});
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en el puerto ${PORT}`);
});

