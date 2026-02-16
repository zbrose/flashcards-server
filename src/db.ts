import "dotenv/config";
import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const query = (text: string, params?: any[]) => pool.query(text, params);

const res = await pool.query("SELECT current_database()");
console.log("Connected to:", res.rows[0].current_database);
