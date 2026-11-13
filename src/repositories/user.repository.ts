import { eq } from "drizzle-orm";
import { db } from "../config/database.js";
import { users, } from "../db/schema.js";

export async function getAll() {
    const allusers = await db.select().from(users);
    return allusers;
}

export async function getById(id: number) {
    const user = await db.select().from(users).where(eq(users.id, id));
    return user;
}
