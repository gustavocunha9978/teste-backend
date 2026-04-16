import { Request, Response } from "express"
import { CreateUserService } from "../../../application/service/createUser.service"
import { UserRepository } from "../../database/repository/user.repository"

export class CreateUserController {
  async handle(req: Request, res: Response) {
    const repository = new UserRepository()
    const service = new CreateUserService(repository)

    const user = await service.execute(req.body)

    return res.status(201).json(user)
  }
}