import { useState } from "react";
import ItemCard from "../components/ItemCard";
import { items } from "../data/item";

function Items() {
  const [search, setSearch] = useState("");

  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="items-page">
      <h1>My Favourite Foods</h1>

      <input
        type="text"
        placeholder="Search your favourite food..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <p>
        Showing {filteredItems.length} of {items.length}
      </p>

      <div className="items-container">
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))
        ) : (
          <p>No food found!</p>
        )}
      </div>
    </div>
  );
}

export default Items;
