import React, { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Checkout({ cart, setCart, placeOrder }) {
  const [total, setTotal] = useState(0);
  const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 700, easing: "ease-in-out", once: true });
    const t = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    setTotal(t);
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const removeFromCart = (id) => setCart(cart.filter((p) => p.id !== id));
  const clearCart = () => setCart([]);
  const updateQuantity = (id, delta) => {
    setCart(
      cart.map((p) =>
        p.id === id ? { ...p, quantity: Math.max(1, p.quantity + delta) } : p
      )
    );
  };

  const handlePlaceOrder = async () => {
    if (cart.length === 0) return;
    await placeOrder();
    clearCart();
    setOrderPlaced(true);
    setTimeout(() => setOrderPlaced(false), 2500);
  };

  if (!cart || cart.length === 0) {
    return (
      <div className="page-wrapper empty-cart">
        <style>{`
          .empty-cart {
            min-height: 80vh;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            font-size: 22px;
            color: #6b7280;
            gap: 12px;
            background: #f9fafb;
            border-radius: 16px;
            box-shadow: 0 12px 30px rgba(0,0,0,0.1);
            padding: 40px 20px;
            max-width: 500px;
            margin: 60px auto;
            text-align: center;
          }
          .empty-cart h2 {
            font-size: 48px;
            font-weight: 900;
            background: linear-gradient(90deg, #4f46e5, #a78bfa);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
          }
          .empty-cart p {
            font-size: 18px;
            font-weight: 600;
          }
        `}</style>
        <h2>🛒 Your cart is empty</h2>
        <p>Add some snacks to enjoy!</p>
      </div>
    );
  }

  return (
    <div className="page-wrapper checkout-page">
      <style>{`
        body {
          font-family: 'Poppins', sans-serif;
          background-color: #f3f4f6;
          margin: 0; padding: 0;
        }
        .page-wrapper {
          max-width: 1200px;
          margin: 0 auto;
          padding: 40px 20px;
        }
        .checkout-page h2 {
          font-size: 36px;
          font-weight: 800;
          text-align: center;
          margin-bottom: 40px;
          background: linear-gradient(90deg,#4f46e5,#a78bfa);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .cart-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        .cart-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: #fff;
          padding: 18px;
          border-radius: 16px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.08);
          transition: all 0.3s ease;
        }
        .cart-item:hover {
          transform: translateY(-3px);
          box-shadow: 0 16px 35px rgba(0,0,0,0.12);
        }
        .cart-item-info {
          display: flex;
          align-items: center;
          gap: 20px;
        }
        .cart-item-info img {
          width: 70px;
          height: 70px;
          border-radius: 12px;
          object-fit: cover;
        }
        .cart-item-info .name {
          font-weight: 600;
          font-size: 17px;
          color: #111827;
        }
        .cart-item-info .quantity {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 6px;
          font-size: 14px;
          color: #4b5563;
        }
        .cart-item-info .quantity button {
          width: 30px;
          height: 30px;
          border: none;
          border-radius: 8px;
          font-weight: 700;
          cursor: pointer;
          color: #fff;
          background: linear-gradient(135deg,#4f46e5,#6366f1);
          transition: all 0.2s ease;
        }
        .cart-item-info .quantity button:hover {
          transform: scale(1.1);
        }
        .cart-item-actions {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .cart-item-actions .price {
          font-weight: 700;
          font-size: 16px;
          background: linear-gradient(90deg,#f43f5e,#fb7185);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .cart-item-actions .remove-btn {
          padding: 8px 16px;
          background: #ef4444;
          color: #fff;
          border: none;
          border-radius: 12px;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.25s ease;
        }
        .cart-item-actions .remove-btn:hover {
          transform: translateY(-2px) scale(1.05);
        }
        .checkout-footer {
          margin-top: 40px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 20px;
          padding-top: 20px;
          border-top: 1px solid #e5e7eb;
        }
        .checkout-footer .total {
          font-size: 22px;
          font-weight: 800;
          background: linear-gradient(90deg,#4f46e5,#a78bfa);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .checkout-footer button {
          padding: 14px 24px;
          border-radius: 14px;
          border: none;
          cursor: pointer;
          font-weight: 700;
          color: #fff;
          transition: all 0.25s ease;
        }
        .checkout-footer .clear-btn {
          background: linear-gradient(135deg,#f59e0b,#facc15);
        }
        .checkout-footer .clear-btn:hover {
          transform: translateY(-2px) scale(1.05);
        }
        .checkout-footer .order-btn {
          background: linear-gradient(135deg,#4f46e5,#6366f1);
        }
        .checkout-footer .order-btn:hover {
          transform: translateY(-2px) scale(1.05);
        }

        /* Modal for order success */
        .order-modal {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          display: flex;
          justify-content: center;
          align-items: center;
          background: rgba(0,0,0,0.5);
          opacity: 0;
          pointer-events: none;
          visibility: hidden;
          transition: opacity 0.3s ease, visibility 0.3s ease;
          z-index: 9999;
        }
        .order-modal.show {
          opacity: 1;
          pointer-events: all;
          visibility: visible;
        }
        .order-modal-content {
          background: #fff;
          border-radius: 1rem;
          padding: 3rem 2rem;
          text-align: center;
          max-width: 400px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.3);
          animation: scaleIn 0.35s ease forwards;
        }
        @keyframes scaleIn {
          0% {
            transform: scale(0.7);
            opacity: 0;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
        .order-modal-content h3 {
          font-size: 26px;
          font-weight: 800;
          margin-bottom: 1rem;
          color: #4f46e5;
        }
        .order-modal-content p {
          font-size: 16px;
          color: #4b5563;
          margin-bottom: 1rem;
        }
        .order-modal-content .checkmark {
          font-size: 50px;
          color: #10b981;
          margin-bottom: 1rem;
        }
      `}</style>

      <h2 data-aos="fade-down">Checkout</h2>

      <div className="cart-list">
        {cart.map((item, i) => (
          <div
            key={item.id}
            className="cart-item"
            data-aos="fade-up"
            data-aos-delay={i * 100}
          >
            <div className="cart-item-info">
              <img
                src={item.imageUrl || "/images/default-product.png"}
                alt={item.name}
              />
              <div>
                <div className="name">{item.name}</div>
                <div className="quantity">
                  <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                  {item.quantity}
                  <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                </div>
              </div>
            </div>
            <div className="cart-item-actions">
              <span className="price">₹{item.price * item.quantity}</span>
              <button
                className="remove-btn"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="checkout-footer">
        <div className="total">Total: ₹{total}</div>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <button className="clear-btn" onClick={clearCart}>
            Clear Cart
          </button>
          <button className="order-btn" onClick={handlePlaceOrder}>
            Place Order
          </button>
        </div>
      </div>

      <div className={`order-modal ${orderPlaced ? "show" : ""}`}>
        <div className="order-modal-content">
          <div className="checkmark">✔️</div>
          <h3>Order Placed!</h3>
          <p>Your tasty snacks are on the way. Thanks for shopping!</p>
        </div>
      </div>
    </div>
  );
}
