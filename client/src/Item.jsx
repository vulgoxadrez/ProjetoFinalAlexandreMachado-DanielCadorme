function Item({ filme }) {
  return (
    <li className="item">
      <span>
        <strong>{filme.name}</strong> — {filme.genre} — ⭐ {filme.rating}
      </span>
    </li>
  );
}

export default Item;