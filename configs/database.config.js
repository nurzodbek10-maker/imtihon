import { Pool } from "pg";

const pool = new Pool({
    host: "localhost",
    port: 3000,
    user: "postgres",
    password: "0000",
    database: "imtihon"
})

export default pool;