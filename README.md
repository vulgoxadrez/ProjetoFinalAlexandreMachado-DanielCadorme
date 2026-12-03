# Coleção de filmes

Projeto final de Redes de Comunicação (Módulo 5).
Tema: os filmes mais bem avaliados.
Alunos: Alexandre Machado e Daniel Cadorme.

## Quem fez o quê

| Aluno | Feature |
|-------|---------|
| Alexandre Machado | Base do server (GET), base do client, **Feature A – Acrescentar** (`POST /api/filmes` + `Formulario.jsx`) |
| Daniel Cadorme | **Feature B – Explorar e apagar** (`DELETE /api/filmes/:id`, botão «Apagar» no `Item.jsx`, filtro por género, pesquisa pelo nome, «A mostrar X de Y») |

## Como pôr a app a correr

Precisa de Node.js instalado. A partir de um clone:

```bash
git clone https://github.com/vulgoxadrez/ProjetoFinalAlexandreMachado-DanielCadorme.git
cd ProjetoFinalAlexandreMachado-DanielCadorme
```

Terminal 1 – o server (fica em http://localhost:3000):

```bash
cd server
npm install
npm start
```

Terminal 2 – o client (abre o endereço que o Vite mostra, normalmente http://localhost:5173):

```bash
cd client
npm install
npm run dev
```

## API

Item de exemplo:

```json
{ "id": 1, "name": "The Shawshank Redemption", "genre": "Drama", "rating": 9.3 }
```

| Método | Rota | Recebe | Responde |
|--------|------|--------|----------|
| GET | /api/filmes | nada | 200 + array de filmes |
| POST | /api/filmes | `{ name, genre, rating }` | 201 + o filme criado (com `id`) |
| POST | /api/filmes | dados inválidos | 400 + `{ "error": "mensagem" }` |
| DELETE | /api/filmes/:id | nada (o id vai no URL) | 204 sem corpo |
| DELETE | /api/filmes/:id | id que não existe | 404 + `{ "error": "mensagem" }` |

Regras de validação do POST: `name` e `genre` obrigatórios; `rating` é um número ≥ 0.
Os `id` são gerados pelo server (maior id existente + 1).

## Revisão do colega

**Daniel sobre a Feature A (Alexandre):** a rota `POST /api/filmes` lê `name`, `genre` e `rating` do `req.body`,
valida cada campo e, se algum falhar, responde logo `400` com `{ error }` sem gravar nada. Se estiver tudo bem,
calcula o id novo (maior id + 1), junta o filme à lista, chama `save()` e responde `201` com o filme criado.
Bem feito: o nome é guardado com `trim()`, por isso um nome só com espaços também é recusado.
No client, o `Formulario.jsx` tem os três campos controlados por `useState` e, ao submeter, faz o `fetch` com `POST`;
se o server responder com erro, a mensagem do 400 aparece junto ao formulário, e se correr bem o filme novo
passa para o `App.jsx` através da prop `onAdd` e entra logo na lista. O botão fica desligado enquanto envia, o que evita filmes repetidos.
Mudava: o `genre` só é verificado se existe; podia também verificar se é um dos géneros da lista do select.

**Alexandre sobre a Feature B (Daniel):** a rota `DELETE /api/filmes/:id` lê o id do URL e procura o filme na lista;
se não existir, responde `404` com `{ error }`, e se existir tira-o, chama `save()` e responde `204`.
No client, o botão «Apagar» do `Item.jsx` chama a prop `onDelete` com o id, e o `App.jsx` faz o `fetch` com `DELETE`.
O filtro por género e a pesquisa por nome calculam uma lista de filmes visíveis a partir da lista completa,
e o «A mostrar X de Y» compara o tamanho das duas.
Bem feito: o filme só sai da lista depois de o server responder 204, por isso se o server falhar o filme não desaparece por engano; e no erro 404 aparece a mensagem que vem do server, o que se vê bem ao apagar o mesmo filme em dois separadores.
Mudava: a mensagem de erro de apagar fica no ecrã mesmo depois de mudar o filtro ou a pesquisa; limpava-a quando o utilizador mexe nos filtros.
## Registo da semana

| Dia | Quem | O quê | Bloqueios / como resolvemos |
|-----|------|-------|------------------------------|
| 26/11 | Alexandre | Tema, repositório e contrato da API; server com `GET /api/filmes` | O Git ficou iniciado dentro da pasta `client` e o projeto foi para o GitHub incompleto; movi o Git para a raiz e apaguei ficheiros a mais (`Read.me` e um `package-lock.json`) |
| 02/12 | Alexandre | `POST /api/filmes` com validação; base do client (`Item.jsx`, fetch do GET) | Tinha descarregado o projeto em ZIP e os commits não funcionavam; passei a clonar o repositório |
| 03/12 | Alexandre | `Formulario.jsx` e ligação ao `App.jsx` | — |
| 03/12 | Daniel | `DELETE /api/filmes/:id` (204/404), botão «Apagar» com `onDelete`, filtro, pesquisa e «A mostrar X de Y» | Testámos o 404 com a app aberta em dois separadores |

## Uso de IA

- Daniel: Usei IA (Claude) para me ajudar a escrever o código da Feature B e o README; revi e testei o código para o conseguir explicar.
- Alexandre: Usei IA (Claude) para aprender, Express e React, para gerar a primeira versão do código do server (GET e POST),para resolver erros que foram aparecendo.