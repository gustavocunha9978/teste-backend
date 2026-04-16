import express from "express"
import cors from "cors"
import path from "path"
import userRoutes from "./modules/user/routes"

const app = express()

app.use(cors())
app.use(express.json())

// 👉 SERVE HTML
app.use(express.static(path.join(__dirname, "public")))

app.use("/users", userRoutes)

app.get("/ping", (req, res) => {
  return res.send("pong")
})

app.listen(4568, () => {
  console.log("Servidor rodando")
})