CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255),
  email VARCHAR(255),
  cnpj VARCHAR(20),
  cpf VARCHAR(20),
  phone VARCHAR(20),
  person VARCHAR(2),
  cep VARCHAR(20),
  street VARCHAR(255),
  number VARCHAR(20),
  complement VARCHAR(255),
  city VARCHAR(100),
  district VARCHAR(100),
  state VARCHAR(50)
);