import express from "express";
import { createCard, getCards, deleteCard, likeCard, dislikeCard } from "../controllers/cards.js";

const cardsRouter = express.Router();

cardsRouter.post("/", createCard);
cardsRouter.get("/", getCards);
cardsRouter.put("/:id/likes", likeCard);
cardsRouter.delete("/:id", deleteCard);
cardsRouter.delete("/:id/likes", dislikeCard);


export default cardsRouter;