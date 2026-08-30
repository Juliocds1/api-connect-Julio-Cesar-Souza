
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

// Buscar usuário pelo ID
function getUserById(req, res) {
    const id = Number(req.params.id);

    const user = users.find(user => user.id === id);

    if (!user) {
        return res.status(404).json({
            error: "Usuário não encontrado"
        });
    }

    res.status(200).json({
        data: user
    });
}

// Atualizar usuário
function updateUser(req, res) {
    const id = Number(req.params.id);

    const user = users.find(user => user.id === id);

    if (!user) {
        return res.status(404).json({
            error: "Usuário não encontrado"
        });
    }

    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            error: "Nome e e-mail são obrigatórios"
        });
    }

    user.name = name;
    user.email = email;

    res.status(200).json({
        data: user
    });
}

// Excluir usuário
function deleteUser(req, res) {
    const id = Number(req.params.id);

    const index = users.findIndex(user => user.id === id);

    if (index === -1) {
        return res.status(404).json({
            error: "Usuário não encontrado"
        });
    }

    users.splice(index, 1);

    res.status(204).send();
}

module.exports = {
    getUsers,
    createUser,
    getUserById,
    updateUser,
    deleteUser
};