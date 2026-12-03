import { eq } from "drizzle-orm";
import { db } from "../config/database.js";
import { users, } from "../db/schema.js";


export async function getAll() {
    const allusers = await db.select().from(users);
    return allusers;
}

export async function getById(id: number) {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user ?? null;
}

export async function createUser(name:string, email:string) {
    const [user] = await db.insert(users).values({name, email}).returning();
    return user;

}

export async function deleteUser(id: number) {
    const [user] = await db
        .delete(users)
        .where(eq(users.id, id))
        .returning();

    return user;
}

export async function updateUser(id:number, name: string, email: string) {
    const [user]  = await db
    .update(users)
    .set({name, email})
    .where(eq(users.id, id))
    .returning();

    return user;
}

export async function patchUser(id:number, data: {name?:string; email?: string}) {
    const [user] = await db
    .update(users)
    .set(data)
    .where(eq(users.id, id))
    .returning();

    return user;
}