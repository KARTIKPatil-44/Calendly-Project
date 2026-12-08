import { findAllUsers as findAllUsersService,
    findById as findByIdService, 
    deleteUser as deleteUserService, 
    updateUser as updateUserService, 
    createUser as CreateUserService
    } from "../services/user.services.js";
import {  Request, Response } from "express";
import { sendSuccess } from "../utils/api-response.js";

export async function findAllUsers(_req: Request, res: Response) {
    const response = await findAllUsersService();
   sendSuccess(res, response);
}
export async function findById(req: Request, res: Response) {
    const {id} = req.params;
    const response = await findByIdService(Number(id));
    sendSuccess(res,response);
}

export async function CreateUser(req: Request, res: Response) {
    const newUser = await CreateUserService(req.body);
    sendSuccess(res, newUser, 201, "User created successfully");
}


export async function updateUser(req: Request, res: Response) {
    const {id} = req.params;
    const updateUser = await updateUserService(Number(id), req.body);
    sendSuccess(res,updateUser, 200, "User updated successfully")
}
export async function deleteUser(req: Request, res: Response) {
    const { id } = req.params;
    const deleteUser = await deleteUserService(Number(id));
    sendSuccess(res, deleteUser,200, "User deleted successfully");
}


