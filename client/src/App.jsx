import { useState, useEffect } from "react";
import Item from "./Item";
import Formulario from "./Formulario";
import { API, GENEROS } from "./config";
import "./App.css";

function App() {
  const [filmes, setFilmes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState("");
  const [erroApagar, setErroApagar] = useState("");
  const [filtroGenero, setFiltroGenero] = useState("");
  const [pesquisa, setPesquisa] = useState("");

  useEffect(() => {
    async function carregar() {
      try {
        const res = await fetch(API);
        if (!res.ok) throw new Error();
        setFilmes(await res.json());
      } catch {
        setErro("Não foi possível carregar os filmes. O server está ligado?");
      } finally {
        setLoading(false);
      }
    }
    carregar();
  }, []);

  async function apagar(id) {
    setErroApagar("");
    try {
      const res = await fetch(`${API}/${id}`, { method: "DELETE" });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error);
      }
      setFilmes((atuais) => atuais.filter((f) => f.id !== id));
    } catch (e) {
      setErroApagar(e.message || "Não foi possível apagar o filme.");
    }
  }

  function adicionar(novo) {
    setFilmes((atuais) => [...atuais, novo]);
  }

  const visiveis = filmes.filter(
    (f) =>
      (filtroGenero === "" || f.genre === filtroGenero) &&
      f.name.toLowerCase().includes(pesquisa.trim().toLowerCase())
  );

  return (
    <div className="app">
      <h1>🎬 Filmes mais bem avaliados</h1>

      <Formulario onAdd={adicionar} />

      {loading && <p>A carregar...</p>}
      {erro && <p className="erro">{erro}</p>}
      {erroApagar && <p className="erro">{erroApagar}</p>}

      <div className="filtros">
        <input
          type="text"
          placeholder="Pesquisar pelo nome..."
          value={pesquisa}
          onChange={(e) => setPesquisa(e.target.value)}
        />
        <select value={filtroGenero} onChange={(e) => setFiltroGenero(e.target.value)}>
          <option value="">Todos os géneros</option>
          {GENEROS.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
      </div>

      <p>
        A mostrar {visiveis.length} de {filmes.length}
      </p>

      <ul>
        {visiveis.map((f) => (
          <Item key={f.id} filme={f} onDelete={apagar} />
        ))}
      </ul>
    </div>
  );
}

export default App;