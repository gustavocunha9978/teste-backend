import dotenv from "dotenv"
import mysql from "mysql2/promise"

dotenv.config()

export const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: process.env.MYSQLDB_PASSWORD,
  database: process.env.MYSQLDB_DATABASE,
  port: Number(process.env.MYSQLDB_PORT)
})