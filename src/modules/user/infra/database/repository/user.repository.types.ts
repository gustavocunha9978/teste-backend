import { CreateUserRequestDTO } from "../../../dto/createUserRequest.dto.types"
import { CreateUserResponseDTO } from "../../../dto/createUserResponse.dto.types"

export interface IUserRepository {
  create(data: CreateUserRequestDTO): Promise<CreateUserResponseDTO>
}