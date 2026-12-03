function Item({ filme, onDelete }) {
  return (
    <li className="item">
      <span>
        <strong>{filme.name}</strong> — {filme.genre} — ⭐ {filme.rating}
      </span>
      <button onClick={() => onDelete(filme.id)}>Apagar</button>
    </li>
  );
}

export default Item;
