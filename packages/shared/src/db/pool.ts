import { Pool } from "pg";
import {config} from "dotenv";
import {resolve} from "node:path";

const envPath = resolve(process.cwd() , ".env");
config({ path : envPath})


// pool is refer to the connection pool of the database which is used to maintain the connections to the database.
// actualy this is base on the microservices arch. which is done for the shared workspace , where it will share the same connection pool to all the services.
// also it can also be refer to as , instead of opengin 100 individual connection for each client , we may open 3 connection pool in starting , and from these pool it will provide the connection to the client.

let pool : Pool | null = null;

export function getPool(): Pool{
    
    if(!pool) {
        const connectionString = process.env.DATABASE_URL;
        console.log(process.env.DATABASE_URL)

        if(!connectionString) throw new Error("DATABASE_URL is not set")

        pool = new Pool({
            connectionString,
        })
    }
    return pool;
}

export async function closePool() : Promise<void> {
    if (pool) {
        await pool.end();
        pool = null;
    }
}


console.log(process.env.DATABASE_URL);
