import { CreateUserRequestDTO } from "../../dto/createUserRequest.dto.types"
import { IUserRepository } from "../../infra/database/repository/user.repository.types"

export class CreateUserService {
  constructor(private repository: IUserRepository) {}

  async execute(data: CreateUserRequestDTO) {
    if (!data.email) {
      throw new Error("Email obrigatório")
    }

    if (!data.person || (data.person !== "pf" && data.person !== "pj")) {
      throw new Error("Tipo de pessoa obrigatório: pf ou pj")
    }

    if (data.person === "pf" && !data.cpf) {
  throw new Error("CPF obrigatório para pessoa física")
    }

    if (data.person === "pj" && !data.cnpj) {
  throw new Error("CNPJ obrigatório para pessoa jurídica")
    }

    return this.repository.create(data)
  }
}