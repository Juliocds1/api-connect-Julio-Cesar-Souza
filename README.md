# API Connect

## Objetivo

A API Connect é uma API REST desenvolvida para uma plataforma de gerenciamento de usuários. O projeto permite cadastrar, consultar, atualizar e excluir usuários, utilizando requisições HTTP e dados no formato JSON.

## Tecnologias utilizadas

* Node.js
* Express
* JavaScript
* Git e GitHub
* Thunder Client para testes da API

## Como executar o projeto

### 1. Instalar as dependências

Após baixar ou clonar o projeto, abra o terminal na pasta do projeto e execute:

```bash
npm install
```

### 2. Iniciar o servidor

Execute:

```bash
node server.js
```

O servidor será iniciado na porta 3000:

```text
http://localhost:3000
```

## Endpoints

| Método | Endpoint     | Função                   |
| ------ | ------------ | ------------------------ |
| GET    | `/users`     | Lista todos os usuários  |
| POST   | `/users`     | Cadastra um novo usuário |
| GET    | `/users/:id` | Busca um usuário pelo ID |
| PUT    | `/users/:id` | Atualiza um usuário      |
| DELETE | `/users/:id` | Remove um usuário        |

## Exemplo de cadastro

### POST `/users`

Envie no corpo da requisição:

```json
{
  "name": "Carlos",
  "email": "carlos@email.com"
}
```

Em caso de sucesso, a API retorna o status:

```text
201 Created
```

## Validação

O cadastro verifica se os campos `name` e `email` foram informados.

Caso algum campo obrigatório esteja faltando, a API retorna:

```json
{
  "error": "Nome e e-mail são obrigatórios"
}
```

Com o status:

```text
400 Bad Request
```

## Respostas utilizadas

* **200 OK** — requisição realizada com sucesso.
* **201 Created** — usuário criado com sucesso.
* **400 Bad Request** — dados enviados de forma incorreta ou incompleta.
* **404 Not Found** — usuário não encontrado.

## Armazenamento dos dados

Para este MVP, os usuários são armazenados em uma estrutura de dados em memória. Dessa forma, os dados permanecem disponíveis enquanto o servidor estiver em execução.

## Estrutura do projeto

```text
api-connect/
├── controllers/
│   └── userController.js
├── data/
│   └── users.js
├── routes/
│   └── userRoutes.js
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

