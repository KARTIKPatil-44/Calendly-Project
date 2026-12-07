import { z} from 'zod';

// Schema Definition
export const createUserSchema = z.object({
    email: z.email('Invalid email address'),
    name: z.string().min(1,'Name is required').max(100, 'Name must be less than 100 characters'),

});

// Inferred DTO Type,  extracts the TypeScript type directly from createUserSchema
export type CreateUserDto = z.infer<typeof createUserSchema>;