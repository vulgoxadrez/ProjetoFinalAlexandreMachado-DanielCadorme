import { useState, useEffect } from "react";
import Item from "./Item";
import { API } from "./config";
import "./App.css";

function App() {
  const [filmes, setFilmes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState("");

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

  return (
    <div className="app">
      <h1>🎬 Filmes mais bem avaliados</h1>

      {loading && <p>A carregar...</p>}
      {erro && <p className="erro">{erro}</p>}

      <ul>
        {filmes.map((f) => (
          <Item key={f.id} filme={f} />
        ))}
      </ul>
    </div>
  );
}

export default App;