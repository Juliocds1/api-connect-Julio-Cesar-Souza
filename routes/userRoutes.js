const express = require("express");
const router = express.Router();

const {
    getUsers,
    createUser
} = require("../controllers/userController");

// Listar usuários
router.get("/users", getUsers);

// Cadastrar usuário
router.post("/users", createUser);

module.exports = router;