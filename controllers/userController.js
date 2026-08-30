const { users } = require("../data/users");

// Listar todos os usuários
function getUsers(req, res) {
    res.status(200).json(users);
}

// Cadastrar um novo usuário
function createUser(req, res) {
    const { name, email } = req.body;

    // Verifica se os campos obrigatórios foram enviados
    if (!name || !email) {
        return res.status(400).json({
            error: "Nome e e-mail são obrigatórios"
        });
    }

    const newUser = {
        id: users.length + 1,
        name: name,
        email: email
    };

    users.push(newUser);

    res.status(201).json({
        data: newUser
    });
}

module.exports = {
    getUsers,
    createUser
};