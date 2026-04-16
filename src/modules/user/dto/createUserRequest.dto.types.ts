export interface CreateUserRequestDTO {
  name: string
  email: string
  cpf?: string
  cnpj?: string
  phone?: string
  person: "pf" | "pj"
  cep?: string
  street?: string
  number?: string
  complement?: string
  city?: string
  district?: string
  state?: string
}