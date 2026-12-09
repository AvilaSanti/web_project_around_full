import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import indexRouter from "./routes/index.js";
import { errorHandler } from "./middleware/error-handler.js";

const app = express();
app.use(cors({ origin: "http://localhost:3000" }));
const PORT = 3001;

mongoose.connect("mongodb://127.0.0.1:27017/aroundb")
  .then(() => console.log("Conectado a MongoDB"))
  .catch((err) => console.error("Error de conexión", err));

app.use(express.json());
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

