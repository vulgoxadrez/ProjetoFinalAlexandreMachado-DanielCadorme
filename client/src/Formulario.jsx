import { useState } from "react";
import { API, GENEROS } from "./config";

function Formulario({ onAdd }) {
  const [name, setName] = useState("");
  const [rating, setRating] = useState("");
  const [genre, setGenre] = useState("");
  const [erro, setErro] = useState("");
  const [aEnviar, setAEnviar] = useState(false);

  async function enviar(e) {
    e.preventDefault();
    setErro("");
    setAEnviar(true);
    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          genre,
          rating: rating === "" ? null : Number(rating),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      onAdd(data);
      setName("");
      setRating("");
      setGenre("");
    } catch (e) {
      setErro(e.message || "Não foi possível adicionar o filme.");
    } finally {
      setAEnviar(false);
    }
  }

  return (
    <form onSubmit={enviar}>
      <input
        type="text"
        placeholder="Nome do filme"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        placeholder="Avaliação"
        step="0.1"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
      />
      <select value={genre} onChange={(e) => setGenre(e.target.value)}>
        <option value="">Escolhe o género</option>
        {GENEROS.map((g) => (
          <option key={g} value={g}>
            {g}
          </option>
        ))}
      </select>
      <button type="submit" disabled={aEnviar}>
        {aEnviar ? "A enviar..." : "Adicionar"}
      </button>
      {erro && <p className="erro">{erro}</p>}
    </form>
  );
}

export default Formulario;
