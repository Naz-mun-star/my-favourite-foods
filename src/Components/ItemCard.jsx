function ItemCard({ item }) {
  return (
    <div className="item-card">
      <h3>{item.name}</h3>
      <p>Category: {item.category}</p>
      <p>Origin: {item.origin}</p>
      <p>Favourite Reason: {item.reason}</p>
    </div>
  );
}

export default ItemCard;
