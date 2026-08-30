const express = require("express");
const userRoutes = require("./routes/userRoutes");

const app = express();

// Permite receber JSON
app.use(express.json());

// Conecta as rotas de usuários
app.use(userRoutes);

// Porta do servidor
const PORT = 3000;

// Inicia o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});