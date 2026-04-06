import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Navbar = ({ setPage }) => {
  const { cart } = useContext(CartContext);

  // 🔥 Button Style
  const btnStyle = {
    padding: "8px 14px",
    borderRadius: "8px",
    border: "none",
    background: "linear-gradient(135deg, #ff4d4d, #ff944d)",
    color: "#fff",
    fontWeight: "bold",
    cursor: "pointer",
    transition: "0.3s"
  };

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "15px 30px",
        background: "#1e1e2f",
        color: "#fff",
        alignItems: "center"
      }}
    >
      <h2>🍔 FoodApp</h2>

      <div style={{ display: "flex", gap: "15px" }}>
        {/* Home */}
        <button
          style={btnStyle}
          onMouseOver={(e) => (e.target.style.opacity = "0.8")}
          onMouseOut={(e) => (e.target.style.opacity = "1")}
          onClick={() => setPage("home")}
        >
          Home
        </button>

        {/* Restaurants */}
        <button
          style={btnStyle}
          onMouseOver={(e) => (e.target.style.opacity = "0.8")}
          onMouseOut={(e) => (e.target.style.opacity = "1")}
          onClick={() => setPage("restaurants")}
        >
          Restaurants
        </button>

        {/* Cart */}
        <button
          style={btnStyle}
          onMouseOver={(e) => (e.target.style.opacity = "0.8")}
          onMouseOut={(e) => (e.target.style.opacity = "1")}
          onClick={() => setPage("cart")}
        >
          Cart ({cart.length})
        </button>
      </div>
    </nav>
  );
};

export default Navbar;