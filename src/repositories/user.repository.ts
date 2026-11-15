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

export async function create(name:string, email:string) {
    const [createUser] = await db.insert(users).values({name, email}).returning();
    return createUser;

}

export async function deleteUserById(id: number) {
    const [deletedUser] = await db
        .delete(users)
        .where(eq(users.id, id))
        .returning();

    return deletedUser;
}