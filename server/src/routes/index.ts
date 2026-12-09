import express from "express";
import usersRouter from "./users.js";
import cardsRouter from "./cards.js";

const indexRouter = express.Router();

indexRouter.use("/users", usersRouter);
indexRouter.use("/cards", cardsRouter);

export default indexRouter;