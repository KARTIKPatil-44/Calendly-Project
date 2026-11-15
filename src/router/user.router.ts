import {Router} from "express";
import { CreateUser, deleteUserController, findAllUsers, findById } from "../controller/user.controller.js";

export const userRouter: Router  = Router(); // we will see the router after /users

userRouter.get('/',findAllUsers); // if there is nothing after /users and its a get request

userRouter.get('/:id',findById ) // if there  is a :id after /api/user and it is get request 

userRouter.post('/', CreateUser) // if there is a nothing after /users and in req body ther is name and email  then its a post request

userRouter.delete('/:id',deleteUserController);