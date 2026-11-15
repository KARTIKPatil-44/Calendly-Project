import { findAllUsers as findAllUsersServices , findById as findByIdService , createUser as CreateUserService , deleteUser as deleteUserService} from "../services/user.services.js";
import { Request, Response } from "express";

 export async function findAllUsers(_req: Request, res: Response){
    const response = await findAllUsersServices();
    res.json(response);
}
export async function findById(req: Request, res: Response) {
    const {id} =  req.params;
    const response = await findByIdService(Number(id));
    res.json(response);
}

export async function CreateUser(req:Request, res:Response) {
    const {name, email}= req.body;
    const response = await CreateUserService(name,email);
    res.json(response);
}

export async function deleteUserController(req:Request, res:Response) {
    const {id} = req.params;
    const response = await deleteUserService(Number(id));
    res.json(response);
}