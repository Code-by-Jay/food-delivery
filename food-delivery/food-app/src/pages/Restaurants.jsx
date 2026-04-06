import { useState } from "react";
import { restaurants } from "../data/data";
import RestaurantCard from "../components/RestaurantCard";
import SearchBar from "../components/SearchBar";

const Restaurants = () => {
  const [search, setSearch] = useState("");

  const filtered = restaurants.filter((r) =>
    r.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ marginBottom: "20px" }}>Restaurants</h1>

      <SearchBar search={search} setSearch={setSearch} />

      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {filtered.map((r) => (
          <RestaurantCard key={r.id} restaurant={r} />
        ))}
      </div>
    </div>
  );
};

export default Restaurants;