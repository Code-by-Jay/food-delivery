import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const RestaurantCard = ({ restaurant }) => {
  const { addToCart } = useContext(CartContext);

  return (
    <div style={{
      borderRadius: "12px",
      padding: "15px",
      margin: "10px",
      width: "220px",
      boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
      background: "#fff"
    }}>
      <h3>{restaurant.name}</h3>
      <p style={{ color: "gray" }}>{restaurant.cuisine}</p>
      <p>⭐ {restaurant.rating}</p>

      <button
  onClick={() => addToCart(restaurant)}
  style={{
    marginTop: "10px",
    padding: "10px",
    width: "100%",
    background: "linear-gradient(135deg, #ff4d4d, #ff944d)",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontWeight: "bold",
    transition: "0.3s",
    cursor: "pointer"
  }}
  onMouseOver={(e) => (e.target.style.opacity = "0.8")}
  onMouseOut={(e) => (e.target.style.opacity = "1")}
>
  Add to Cart
</button>
    </div>
  );
};

export default RestaurantCard;