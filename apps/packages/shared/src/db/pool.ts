import { Pool } from "pg";

process.loadEnvFile(new URL("../../../../.env", import.meta.url));


console.log(process.env.DATABASE_URL);
