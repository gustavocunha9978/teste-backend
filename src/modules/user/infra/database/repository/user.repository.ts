import { db } from "../../../../../infra/database/mysql"
import { IUserRepository } from "./user.repository.types"
import { CreateUserRequestDTO } from "../../../dto/createUserRequest.dto.types"
import { CreateUserResponseDTO } from "../../../dto/createUserResponse.dto.types"
import { ResultSetHeader } from "mysql2"

export class UserRepository implements IUserRepository {
  async create(data: CreateUserRequestDTO): Promise<CreateUserResponseDTO> {
    const [result] = await db.execute(
      {
        sql: `INSERT INTO users (name, email, cnpj, cpf, phone, person, cep, street, number, complement, city, district, state)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        values: [data.name,
    data.email,
    data.cnpj || null,
    data.cpf || null,
    data.phone || null,
    data.person,
    data.cep || null,
    data.street || null,
    data.number || null,
    data.complement || null,
    data.city || null,
    data.district || null,
    data.state || null]
      }
    ) as [ResultSetHeader, any]

    return {
      id: result.insertId,
      name: data.name,
      email: data.email
    }
  }
}