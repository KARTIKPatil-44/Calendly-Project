import "dotenv/config";
import {drizzle} from "drizzle-orm/node-postgres"
import pg from "pg";

const {Pool} = pg;

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});

export const db = drizzle({
    client: pool,
});

export async function connectDatabase() {
    try{
        const client = await pool.connect();
        console.log("[Database]: connected successfully");
        client.release();
    }catch(error){
        console.log("[Database]: connection failde", error);
        process.exit(1);
    }
}