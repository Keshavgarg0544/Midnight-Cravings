import React, { useEffect } from "react";

export default function Cart({ cart, removeFromCart, placeOrder, setCart }) {
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) setCart(JSON.parse(savedCart));
  }, [setCart]);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "40px auto",
        background: "#ffffff",
        padding: "25px",
        borderRadius: "16px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
        transition: "transform 0.3s ease",
      }}
    >
      <h2
        style={{
          fontSize: "24px",
          fontWeight: "700",
          marginBottom: "20px",
          textAlign: "center",
          color: "#111",
        }}
      >
        🛒 Your Cart
      </h2>

      {cart.length === 0 && (
        <p
          style={{
            textAlign: "center",
            fontSize: "16px",
            color: "#555",
            margin: "20px 0",
          }}
        >
          Cart is empty 😕
        </p>
      )}

      {cart.map((item) => (
        <div
          key={item.id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "12px 0",
            borderBottom: "1px solid #eee",
          }}
        >
          <div>
            <strong style={{ fontSize: "16px", color: "#111" }}>
              {item.name}
            </strong>
            <p
              style={{
                margin: 0,
                fontSize: "14px",
                color: "#555",
              }}
            >
              Qty: {item.quantity} × ₹{item.price}
            </p>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ fontWeight: "600", color: "#10b981" }}>
              ₹{item.price * item.quantity}
            </span>
            <button
              onClick={() => removeFromCart(item.id)}
              style={{
                background: "#ef4444",
                color: "#fff",
                border: "none",
                padding: "6px 12px",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "600",
                transition: "background 0.2s ease",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "#dc2626")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "#ef4444")
              }
            >
              ✖
            </button>
          </div>
        </div>
      ))}

      {cart.length > 0 && (
        <div style={{ marginTop: "20px", textAlign: "center" }}>
          <h3 style={{ fontSize: "20px", fontWeight: "700", color: "#111" }}>
            Total: ₹{total}
          </h3>
          <button
            onClick={() => {
              placeOrder();
              localStorage.removeItem("cart");
            }}
            style={{
              marginTop: "15px",
              background: "linear-gradient(135deg, #10b981, #34d399)",
              color: "#fff",
              border: "none",
              padding: "12px 25px",
              borderRadius: "10px",
              cursor: "pointer",
              fontWeight: "700",
              fontSize: "16px",
              boxShadow: "0 4px 15px rgba(16,185,129,0.3)",
              transition: "transform 0.2s ease, box-shadow 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.boxShadow =
                "0 6px 20px rgba(16,185,129,0.4)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow =
                "0 4px 15px rgba(16,185,129,0.3)";
            }}
          >
            ✅ Place Order
          </button>
        </div>
      )}
    </div>
  );
}
