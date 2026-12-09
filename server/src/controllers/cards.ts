import type { Request, Response } from "express";
import Card from "../models/card.js";


export const createCard = async (req: Request, res: Response) => {
  const userId = req.user?._id;
  if (!userId) {
    throw Object.assign(new Error("Usuario no autorizado"), { statusCode: 401 });
  }
  const card = await Card.create({ name: req.body.name, link: req.body.link, owner: userId });
  res.status(201).send(card);
}

export const getCards = async (req: Request, res: Response) => {
  const cards = await Card.find({});
  const userId = req.user?._id;
  const cardsWithIsLiked = cards.map((card) => ({
    ...card.toObject(),
    isLiked: card.likes.some((id) => id.toString() === userId),
  }));
  res.send(cardsWithIsLiked);
}

export const deleteCard = async (req: Request, res: Response) => {
  const card = await Card.findByIdAndDelete(req.params.id);

  if(!card) {
    throw Object.assign(new Error("No se encontró ninguna tarjeta"), { statusCode: 404 });
  }
  res.send(card);
}

export const likeCard = async (req: Request, res: Response) => {
  const card = await Card.findByIdAndUpdate(
    req.params.id,
    { $addToSet: { likes: req.user?._id } },
    { new: true },
  );

  if(!card) {
    throw Object.assign(new Error("No se encontró ninguna tarjeta con ese id"), { statusCode: 404 });
  }
  const userId = req.user?._id;
  res.send({
    ...card.toObject(),
    isLiked: card.likes.some((id) => id.toString() === userId),
  });
};

export const dislikeCard = async (req: Request, res: Response) => {
  const card = await Card.findByIdAndUpdate(
    req.params.id,
    { $pull: { likes: req.user?._id } },
    { new: true },
  );
  if(!card) {
    throw Object.assign(new Error("No se encontró ninguna tarjeta con ese id"), { statusCode: 404 });
  }
  const userId = req.user?._id;
  res.send({
    ...card.toObject(),
    isLiked: card.likes.some((id) => id.toString() === userId),
  });
};