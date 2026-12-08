import { z} from 'zod';

// Schema Definition
export const createUserSchema = z.object({
    email: z.email('Invalid email address'),
    name: z.string().min(1,'Name is required').max(100, 'Name must be less than 100 characters'),

});


export const updateUserSchema = z.object({
    email: z.email("Invalid email address").optional(),
    name: z.string().min(1,"Name is required").max(100,"Name must be less than 100 characters").optional(),
}).refine((data) => data.email !== undefined || data.name != undefined,{
    message: "At least one field must be provided",
});


// Inferred DTO Type,  extracts the TypeScript type directly from createUserSchema
export type CreateUserDto = z.infer<typeof createUserSchema>;
export type UpdateUserDto = z.infer<typeof updateUserSchema>;