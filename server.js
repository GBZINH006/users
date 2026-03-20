import express from 'express';

const app = express();

const users = [];

app.use(express.json());

app.post('/users', (req, res) => {
    users.push(req.body)
    res.status(201).json(req.body)
});

app.get('/users', (req, res) => {
    res.json(users)
});


app.listen(3000, console.log('Servidor Rodando em http://localhost:3000/users'));