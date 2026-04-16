import { Router } from "express"
import { CreateUserController } from "./infra/http/controller/createUser.controller"

const router = Router()
const controller = new CreateUserController()

router.post("/", (req, res) => controller.handle(req, res))

export default router