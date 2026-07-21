const express = require('express');
const app = express();
const port = 3000;

//criar rota padrao ou raiz
app.get('/', (req, res) => {
  res.send('Hello World!');
});
app.get("/bomba", (req, res) => {
    try {
        console.log(req.query);

        const user = req.query.user ?? "Anônimo";
        const target = req.query.target || user;

        if (Math.random() < 0.3) {
            return res.status(200).send(`/timeout ${target} 60 💣 BOOM!`);
        }

        return res.status(200).send(`💨 ${target} escapou da bomba!`);
    }
    catch (err) {
        console.error(err);

        return res.status(500).json({
            erro: err.message
        });
    }
});

//iniciar o servidor
app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});