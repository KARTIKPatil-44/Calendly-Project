import { findAllUsers as findAllUsersService, findById as findByIdService, createUserById as CreateUserService, deleteUserById as deleteUserService, updateUserById, patchUserById } from "../services/user.services.js";
import { NextFunction, Request, Response } from "express";
import { sendSuccess } from "../utils/api-response.js";

export async function findAllUsers(_req: Request, res: Response) {
    const response = await findAllUsersService();
   sendSuccess(res, response);
}
export async function findById(req: Request, res: Response, next: NextFunction) {
    const {id} = req.params;
    const response = await findByIdService(Number(id));
    sendSuccess(res,response);
}

export async function CreateUser(req: Request, res: Response) {
    const { name, email } = req.body;
    const response = await CreateUserService(name, email);
    res.json(response);
}

export async function deleteUser(req: Request, res: Response) {
    const { id } = req.params;
    const response = await deleteUserService(Number(id));
    res.json(response);
}

export async function updateUser(req: Request, res: Response) {
    const id = Number(req.params.id);
    const { name, email } = req.body;
    const response = await updateUserById(id, name, email);
    res.json(response);
}

export async function patchUser(req: Request, res: Response) {
    const id = Number(req.params.id);
    const { name, email } = req.body ?? {}
    const response = await patchUserById(id, { name, email });
    res.json(response);
}