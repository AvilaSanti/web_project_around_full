import express from "express";
import { createUser, getUsers, getUserById, getCurrentUser, updateUserProfile, updateUserAvatar } from "../controllers/users.js";

const usersRouter = express.Router();

usersRouter.post("/", createUser);
usersRouter.get("/", getUsers);
usersRouter.get("/me", getCurrentUser);
usersRouter.patch("/me", updateUserProfile);
usersRouter.patch("/me/avatar", updateUserAvatar);
usersRouter.get("/:id", getUserById);


export default usersRouter;