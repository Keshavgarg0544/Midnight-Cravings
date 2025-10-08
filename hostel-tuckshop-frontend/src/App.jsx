import { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Checkout from "./pages/Checkout";
import OrderHistory from "./components/OrderHistory";
import NewProduct from "./pages/NewProduct";
import ManageProducts from "./pages/ManageProducts";
import Login from "./components/login";
import Signup from "./components/signup";
import api from "./api";

function isTokenExpired(token) {
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return Date.now() >= payload.exp * 1000;
  } catch (e) {
    return true;
  }
}

export default function App() {
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (token && isTokenExpired(token)) {
      handleLogout();
    }
  }, []); 
  useEffect(() => {
    if (user) localStorage.setItem("user", JSON.stringify(user));
    else localStorage.removeItem("user");
  }, [user]);

  useEffect(() => {
    if (token) localStorage.setItem("token", token);
    else localStorage.removeItem("token");
  }, [token]);

  const addToCart = (product) => {
    setCart((prev) => {
      const exist = prev.find((p) => p.id === product.id);
      if (exist)
        return prev.map((p) =>
          p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
        );
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const placeOrder = async () => {
    if (cart.length === 0) return alert("Cart is empty!");

    const orderRequest = {
      userId: user ? user.id : null,
      items: cart.map((item) => ({ itemId: item.id, quantity: item.quantity })),
    };

    try {
      const res = await api.post("/orders", orderRequest);
      alert("Order placed! ID: " + res.data.id);
      setCart([]);
    } catch (err) {
      console.error(err);
      alert("Failed to place order: " + (err.response?.data || err.message));
    }
  };

  const handleLogin = (loggedInUser, newToken) => {
    setUser(loggedInUser);
    setToken(newToken);
  };

  const handleLogout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  return (
    <Router>
      <Navbar cartCount={cart.length} user={user} onLogout={handleLogout} />
      <Routes>
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/signup" element={<Signup onLogin={handleLogin} />} />
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products addToCart={addToCart} />} />

        <Route
          path="/checkout"
          element={
            user ? (
              <Checkout cart={cart} setCart={setCart} placeOrder={placeOrder} />
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route
          path="/orders"
          element={
            user ? <OrderHistory user={user} /> : <Navigate to="/login" />
          }
        />

        {user && user.role === "ADMIN" && (
          <>
            <Route path="/add-product" element={<NewProduct />} />
            <Route path="/manage-products" element={<ManageProducts />} />
          </>
        )}

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}
