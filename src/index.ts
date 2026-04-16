import express from "express"
import cors from "cors"
import path from "path"
import userRoutes from "./modules/user/routes"

const app = express()
const PORT = 4568

app.use(cors())
app.use(express.json())

app.use(express.static(path.join(__dirname, "public")))

app.use("/users", userRoutes)

app.get("/ping", (req, res) => {
  return res.send("pong")
})

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`)
})