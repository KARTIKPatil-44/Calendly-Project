import {Router} from "express";
import { findAllUsers, findById } from "../controller/user.controller.js";

export const userRouter: Router  = Router(); // we will see the router after /users

userRouter.get('/',findAllUsers); // if ther is nothing after /users and its a get request

userRouter.get('/:id',findById )
