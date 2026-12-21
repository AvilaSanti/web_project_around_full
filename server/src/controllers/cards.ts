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
  const userId = req.user?._id;
  if(!userId){
    throw Object.assign(new Error("Usuario no autorizado"), { statusCode: 401})
  }
  const cards = await Card.find({ owner: userId }).sort({ _id: -1 });
  const cardsWithIsLiked = cards.map((card) => ({
    ...card.toObject(),
    isLiked: card.likes.some((id) => id.toString() === userId),
  }));
  res.send(cardsWithIsLiked);
}

export const deleteCard = async (req: Request, res: Response) => {
  const card = await Card.findById(req.params.id);

  if(!card) {
    throw Object.assign(new Error("No se encontró ninguna tarjeta"), { statusCode: 404 });
  }

  if(card.owner.toString() !== req.user?._id) {
    throw Object.assign(new Error("No puedes eliminar una tarjeta que no es tuya"), {statusCode: 403})
  }
  await card.deleteOne();
  res.send(card);
}

export const likeCard = async (req: Request, res: Response) => {
  const card = await Card.findById( req.params.id );

  if(!card) {
    throw Object.assign(new Error("No se encontró ninguna tarjeta con ese id"), { statusCode: 404 });
  }

  if(card.owner.toString() !== req.user?._id){
    throw Object.assign(new Error("No tienes permiso para dar like a esta tarjeta"), {statusCode: 403})
  }
  await card.updateOne({ $addToSet: { likes: req.user?._id } });

  const updatedCard = await Card.findById(req.params.id);
  if(!updatedCard) {
    throw Object.assign(new Error("No se encontró la tarjeta actualizada"), { statusCode: 404});
  }
  const userId = req.user?._id;
  res.send({
    ...updatedCard.toObject(),
    isLiked: updatedCard.likes.some((id) => id.toString() === userId),
  });
};

export const dislikeCard = async (req: Request, res: Response) => {
  const card = await Card.findById(req.params.id,);

  if(!card) {
    throw Object.assign(new Error("No se encontró ninguna tarjeta con ese id"), { statusCode: 404 });
  }

  if(card.owner.toString() !== req.user?._id){
    throw Object.assign(new Error("No tienes permiso para dar dislike a esta tarjeta"), {statusCode: 403});
  }
  await card.updateOne({ $pull: { likes: req.user?._id } });

  const updateCard = await Card.findById(req.params.id);
  if(!updateCard) {
    throw Object.assign(new Error("No se encontró la tarjeta actualizada"), { statusCode: 404})
  }
  const userId = req.user?._id;
  res.send({
    ...updateCard.toObject(),
    isLiked: updateCard.likes.some((id) => id.toString() === userId),
  });
};