import { Response } from "express";

//Generic Payload Interface
interface SuccessPayload<T> {
    success: true;
    data: T;
    message?: String
}

//Helper Function Signature
export function sendSuccess<T>(res: Response, data: T,message?: string, statusCode = 200,): void {

    //Building and Sending the Response
    const body : SuccessPayload<T> = {
        success: true,
        data
    };

    if(message) body.message = message;

    res.status(statusCode).json(body);
}

