import dotenv from 'dotenv';
dotenv.config();


import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import indexRouter from "./routes/index.js";
import { errorHandler } from "./middleware/error-handler.js";
import { createUser, login } from "./controllers/users.js"

const app = express();
app.use(cors({ origin: "http://localhost:3000" }));
const mongoUri = process.env.MONGO_URI!
const PORT = process.env.PORT || 3001;

mongoose
 .connect(mongoUri)
 .then(() => console.log("Conectado a MongoDB"))
 .catch((err) => console.error("Error de conexión", err));

app.use(express.json());
app.post("/signup", createUser);
app.post("/signin", login);
app.use((req, res, next) => {
  req.user = {
    _id: "6b08476e22472e9d50ae3817",
  };

  next();
});
app.use(indexRouter);
app.use((req, res) => {
  res.status(404).json({ "message": "Recurso solicitado no encontrado" });
});
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Servidor ejecutándose en el puerto ${PORT}`);
});

