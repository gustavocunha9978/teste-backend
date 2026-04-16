import { readFile } from "fs/promises"
import path from "path"
import { db } from "./mysql"

async function runMigration() {
  const migrationPath = path.resolve(__dirname, "../../../src/infra/database/migrations/001-create-users.sql")
  const sql = await readFile(migrationPath, "utf-8")

  console.log(`Executando migration: ${migrationPath}`)
  await db.query(sql)
  console.log("Migration executada com sucesso.")
  process.exit(0)
}

runMigration().catch((error) => {
  console.error("Erro ao executar migration:", error)
  process.exit(1)
})
