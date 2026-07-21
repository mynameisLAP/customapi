const express = require('express');
const app = express();
const port = 3000;

//criar rota padrao ou raiz
app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get("/bomba", (req, res) => {
    const user = req.query.user;
    const target = req.query.target || user;

    if (Math.random() < 0.3) {
        res.send(`/timeout ${target} 60 💣 BOOM!`);
    } else {
        res.send(`💨 ${target} escapou da bomba!`);
    }
});

//iniciar o servidor
app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});