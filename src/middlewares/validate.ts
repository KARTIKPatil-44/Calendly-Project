import { NextFunction, Request, Response } from "express";
import { z } from "zod";
import { badRequest } from "../utils/api-error.js";


// Middleware Factory Function
export const validate = (schema: z.ZodType) =>
    (req: Request, _res: Response, next: NextFunction) => {

        // Safe Parsing without forcing you to wrap it in a try/catch block
        const result = schema.safeParse(req.body);

        if (!result.success) {
            throw badRequest('Validateion failed', result.error.issues);
        }
        
         // if the validation passes
        req.body = result.data;

        next(); // calling controller with the validated data
    }
