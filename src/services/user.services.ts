import { getAll, getById, create,  deleteUserById,  } from "../repositories/user.repository.js";

export async function findAllUsers() {
    const users = await getAll();

    return users;
}

export async function findById(id: number) {
    const user = await getById(id);
    if(!user){
        throw new Error("user not found");
    }
    return user;
}

export async function createUser (name: string, email: string) {
    const newUser = await create (name,email);
    return  newUser
}

export async function deleteUser (id:number) {
    const user = await deleteUserById(id);
    if(!user){
        throw new Error("user not found");
    }
    return user;
}