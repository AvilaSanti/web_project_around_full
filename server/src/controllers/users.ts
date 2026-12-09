import type { Request, Response } from "express";
import User from "../models/user.js";

export const createUser = async (req: Request, res: Response) => {
const user = await User.create({ name: req.body.name, about: req.body.about, avatar: req.body.avatar });
res.status(201).send(user);
};

export const getUsers = async (req: Request, res: Response) => {
  const users = await User.find({});
  res.send(users);
};

export const getCurrentUser = async (req: Request, res: Response) => {
  const user = await User.findById(req.user?._id);
  if(!user) {
    throw Object.assign(new Error("No se encontró ningún usuario"), { statusCode: 404 });
  }
  res.send(user);
}

export const getUserById = async (req: Request, res: Response) => {
  const user = await User.findById(req.params.id);
  if(!user) {
    throw Object.assign(new Error("No se encontró ningún usuario actual"), { statusCode: 404 });
  }
  res.send(user);
};

export const updateUserProfile = async (req: Request, res: Response) => {
  const user = await User.findByIdAndUpdate( req.user?._id, { name: req.body.name, about: req.body.about }, { new: true, runValidators: true } );
  if (!user) {
    throw Object.assign(new Error("No se encontró el usuario para actualizar"), { statusCode: 404 });
  }
  res.send(user);
}

export const updateUserAvatar = async (req: Request, res: Response) => {
  const user = await User.findByIdAndUpdate( req.user?._id, { avatar: req.body.avatar}, { new: true, runValidators: true } )
    if (!user) {
    throw Object.assign(new Error("No se encontró el usuario para actualizar"), { statusCode: 404 });
  }
  res.send(user);
};

