import express from "express";
import cors from "cors";
import fs from "fs";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Lê o caderno UMA vez, quando o server arranca
let filmes = JSON.parse(fs.readFileSync("./filmes.json", "utf-8"));

// Grava a lista atual no caderno
function save() {
  fs.writeFileSync("./filmes.json", JSON.stringify(filmes, null, 2));
}

app.get("/api/filmes", (req, res) => {
  res.json(filmes);
});

app.post("/api/filmes", (req, res) => {
  const { name, genre, rating } = req.body;

  if (!name || !name.trim()) {
    return res.status(400).json({ error: "O nome é obrigatório" });
  }
  if (!genre) {
    return res.status(400).json({ error: "O género é obrigatório" });
  }
  if (typeof rating !== "number" || isNaN(rating) || rating < 0) {
    return res.status(400).json({ error: "A avaliação tem de ser um número maior ou igual a 0" });
  }

  const maxId = filmes.length ? Math.max(...filmes.map((f) => f.id)) : 0;
  const novo = { id: maxId + 1, name: name.trim(), genre, rating };

  filmes.push(novo);
  save();
  res.status(201).json(novo);
});

app.delete("/api/filmes/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = filmes.findIndex((f) => f.id === id);

  if (index === -1) {
    return res.status(404).json({ error: `O filme com id ${req.params.id} não existe` });
  }

  filmes.splice(index, 1);
  save();
  res.status(204).end();
});

app.listen(PORT, () => {
  console.log(`Server a correr em http://localhost:${PORT}`);
});