import { eq } from "drizzle-orm";
import { db } from "../config/database.js";
import { users, } from "../db/schema.js";
import { CreateUserDto, UpdateUserDto } from "../dtos/user.dto.js";


export async function getAll() {
    const allusers = await db.select().from(users);
    return allusers;
}

export async function getById(id: number) {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user ?? null;
}

export async function findByEmail(email: string) {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user ?? null;
}
export async function create(data: CreateUserDto) {
    const [user] = await db.insert(users).values(data).returning();
    return user ?? null;

}

export async function update(id: number, data:UpdateUserDto) {
    const [user] = await db.update(users).set(data).where(eq(users.id, id)).returning();
    return user ?? null;

}

export async function remove(id: number) {
    const [user] = await db.delete(users).where(eq(users.id, id)).returning();
    return user ?? null;
}

