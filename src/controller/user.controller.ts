import { findAllUsers as findAllUsersServices , findById as findByIdService } from "../services/user.services.js";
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