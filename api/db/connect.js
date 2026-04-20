import "dotenv/config";
import mysql from "mysql2/promise";

const env = process.env;

export const pool = mysql.createPool({
  host: env.DB_HOST || "localhost",
  port: Number(env.DB_PORT || 3306),
  user: env.DB_USER || "root",
  password: env.DB_PASS || "123456",
  database: env.DB_NAME || "journeypro",
  waitForConnections: true,
  connectionLimit: Number(env.DB_POOL_SIZE || 10),
  queueLimit: 0,
});
