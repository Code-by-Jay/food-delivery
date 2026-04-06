
import { useState } from "react";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Restaurants from "./pages/Restaurants";
import CartPage from "./pages/CartPage";

function App() {
  const [page, setPage] = useState("home");

  return (
    <>
      <Navbar setPage={setPage} />

      {page === "home" && <Home />}
      {page === "restaurants" && <Restaurants />}
      {page === "cart" && <CartPage />}
    </>
  );
}

export default App;