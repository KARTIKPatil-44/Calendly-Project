import { getAll, getById, createUser, deleteUser, updateUser, patchUser, } from "../repositories/user.repository.js";
import { notFound } from "../utils/api-error.js";

export async function findAllUsers() {
    const users = await getAll();

    return users;
}

export async function findById(id: number) {
    const user = await getById(id);
    if (!user) {
        throw notFound("User not found");
    }
    return user;
}

export async function createUserById(name: string, email: string) {
    const user = await createUser(name, email);
    return user;
}

export async function deleteUserById(id: number) {
    const user = await deleteUser(id);
    if (!user) {
        throw new Error("user not found");
    }
    return user;
}

export async function updateUserById(id: number, name: string, email: string) {
    const user = await updateUser(id, name, email);
    if (!user) {
        throw new Error("user not found");
    }
    return user;

}

export async function patchUserById(id: number, data: { name?: string; email?: string }) {
    const user = await patchUser(id, data);
    if (!user) {
        throw new Error("user not found");
    }

    return user;
}