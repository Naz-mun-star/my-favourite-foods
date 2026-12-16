import { useParams, Link } from "react-router-dom";
import { items } from "../data/item";

function ItemDetails() {
  const { id } = useParams();

  const item = items.find((food) => food.id === Number(id));

  if (!item) {
    return (
      <div>
        <h2>Food Not Found!</h2>
        <Link to="/items">Back to Foods</Link>
      </div>
    );
  }

  return (
    <div className="details-page">
      <h1>{item.name}</h1>

      <p>Category: {item.category}</p>
      <p>Origin: {item.origin}</p>
      <p>Favourite Reason: {item.reason}</p>

      <Link to="/items">Back to Foods</Link>
    </div>
  );
}

export default ItemDetails;
