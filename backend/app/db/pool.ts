import pg, { type PoolClient } from "pg";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const { Pool } = pg;
const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, "..", "..", "..", ".env") });

export const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

pool.on("connect", () => {
  console.log(
    `DB ${process.env.DB_NAME} connected to port ${process.env.DB_PORT}`,
  );
});

pool.on("error", () => {
  console.log(`Unexpected error connecting to DB ${process.env.DB_NAME}`);
});

export async function query(
  text: string,
  params?: unknown[],
  client?: PoolClient,
) {
  const timeStart = Date.now();
  const executor = client ?? pool;

  const result = await executor.query(text, params);

  console.log("SQL Query", {
    text: text.replace(/\s+/g, " ").trim(),
    params,
    rows: result.rowCount,
    time_ms: Date.now() - timeStart,
    timestamp: new Date().toLocaleString(),
  });

  return result;
}
