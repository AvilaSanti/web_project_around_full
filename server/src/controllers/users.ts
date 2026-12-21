import type { Request, Response } from "express";
import User from "../models/user.js";
import bcrypt from 'bcrypt';
import mongoose from "mongoose";
import jwt from 'jsonwebtoken';

export const createUser = async (req: Request, res: Response) => {
 const { email, password } = req.body;

 if (!email || !password) {
  throw Object.assign(new Error('No se encontró ningún correo o contraseña'), { statusCode: 400 });
 };

 if( password.length  < 8) {
  throw Object.assign(new Error('La contraseña debe tener al menos 8 caracteres'), { statusCode: 400 });
 };

 const hashedPassword = await bcrypt.hash(password, 8);

 try {
   const user = await User.create({ name: req.body.name, about: req.body.about, avatar: req.body.avatar, email: req.body.email, password: hashedPassword });
   res.status(201).send({ _id: user._id, email: user.email, name: user.name, about: user.about, avatar: user.avatar });
   } catch (err: unknown) {
   if (err instanceof mongoose.mongo.MongoServerError && err.code === 11000) {
     throw Object.assign(new Error('Ya existe'), { statusCode: 409 });
    }
   throw err;
   };
 return;
};

export const login = async(req: Request, res: Response) => {
 const { email, password } = req.body;
 if (!email || !password) {
   throw Object.assign(new Error('No se encontró ningún correo o contraseña'), { statusCode: 400 });
 };

 const user = await User.findOne({ email }).select('+password');
 if(!user) {
   throw Object.assign(new Error('Credenciales inválidas'), { statusCode: 401});
 };

 const isMatch = await bcrypt.compare(password, user.password);
 if(!isMatch) {
   throw Object.assign(new Error('Credenciales inválidas'), { statusCode: 401});
 };

 const token = jwt.sign(
   { _id: user._id },
   process.env.JWT_SECRET!,
   { expiresIn: '7d' }
 );

 res.status(200).send({ token, _id: user._id, email: user.email, name: user.name, about: user.about, avatar: user.avatar });
};

export const getUsers = async (req: Request, res: Response) => {
  const users = await User.find({});
  const safeUsers = users.map((user) => ({
    _id: user._id, name: user.name, about: user.about, avatar: user.avatar
  })
 );
 res.send(safeUsers);
};

export const getCurrentUser = async (req: Request, res: Response) => {
  const user = await User.findById(req.user?._id);
  if(!user) {
    throw Object.assign(new Error("No se encontró ningún usuario"), { statusCode: 404 });
  }
  const safeUser = { _id: user._id, email: user.email, name: user.name, about: user.about, avatar: user.avatar };
  res.send(safeUser);
}

export const getUserById = async (req: Request, res: Response) => {
  const user = await User.findById(req.params.id);
  if(!user) {
    throw Object.assign(new Error("No se encontró ningún usuario actual"), { statusCode: 404 });
  }
  const safeUser = { _id: user._id, name: user.name, about: user.about, avatar: user.avatar };
  res.send(safeUser);
};

export const updateUserProfile = async (req: Request, res: Response) => {
  const user = await User.findByIdAndUpdate( req.user?._id, { name: req.body.name, about: req.body.about }, { new: true, runValidators: true } );
  if (!user) {
    throw Object.assign(new Error("No se encontró el usuario para actualizar"), { statusCode: 404 });
  }
  const safeUser = { _id: user._id, email: user.email, name: user.name, about: user.about, avatar: user.avatar };
  res.send(safeUser);
}

export const updateUserAvatar = async (req: Request, res: Response) => {
  const user = await User.findByIdAndUpdate( req.user?._id, { avatar: req.body.avatar}, { new: true, runValidators: true } )
    if (!user) {
    throw Object.assign(new Error("No se encontró el usuario para actualizar"), { statusCode: 404 });
  }
  const safeUser = { _id: user._id, email: user.email, name: user.name, about: user.about, avatar: user.avatar };
  res.send(safeUser);
};

