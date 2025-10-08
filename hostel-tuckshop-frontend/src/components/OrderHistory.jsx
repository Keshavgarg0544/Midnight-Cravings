import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import feather from "feather-icons";
import api from "../api";

export default function OrderHistory({ user }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AOS.init({ duration: 800, easing: "ease-in-out", once: true });
    feather.replace();

    if (!user) return;

    const fetchOrders = async () => {
      setLoading(true);
      try {
        const endpoint =
          user.role === "ADMIN" ? "/orders" : `/orders/user/${user.id}`;
        const res = await api.get(endpoint);
        setOrders(res.data || []);
      } catch (err) {
        console.error("Error fetching orders:", err);
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user]);

  return (
    <div className="orders-page">
      <style>{`
        body {
          font-family: 'Poppins', sans-serif;
          background-color: #f9fafb;
          margin: 0;
          padding: 0;
        }

        .hero {
          background: linear-gradient(to right, #eef2ff, white);
          text-align: center;
          padding: 4rem 1rem;
        }
        .hero h1 {
          font-size: 2.5rem;
          font-weight: bold;
          color: #111827;
        }
        .hero span {
          color: #4f46e5;
        }
        .hero p {
          margin-top: 0.5rem;
          color: #6b7280;
          font-size: 1.125rem;
        }

        .orders-container {
          max-width: 1200px;
          margin: 2rem auto 4rem auto;
          padding: 0 1rem;
        }

        .order-card {
          background: #fff;
          padding: 20px;
          border-radius: 12px;
          box-shadow: 0 8px 20px rgba(0,0,0,0.08);
          margin-bottom: 1.5rem;
          transition: transform 0.2s, box-shadow 0.2s;
        }

        .order-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 10px;
          flex-wrap: wrap;
        }

        .order-id {
          font-weight: 600;
          font-size: 16px;
          color: #333;
        }

        .user-name {
          font-weight: 500;
          font-size: 14px;
          color: #6b7280;
          margin-left: 10px;
        }

        .total-price {
          font-weight: 700;
          font-size: 16px;
          color: #4f46e5;
        }

        .items-list {
          border-top: 1px solid #eee;
          padding-top: 10px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .item-row {
          display: flex;
          justify-content: space-between;
          font-size: 14px;
          color: #555;
        }

        .empty-text {
          text-align: center;
          font-size: 18px;
          color: #6b7280;
          padding: 4rem 0;
        }
      `}</style>

      <section className="hero" data-aos="fade-up">
        <h1>
          📦 <span>Order History</span>
        </h1>
        <p>Review all your past orders and details below.</p>
      </section>

      <div className="orders-container">
        {loading ? (
          <p className="empty-text">Loading orders...</p>
        ) : !user ? (
          <p className="empty-text">Please log in to see your orders.</p>
        ) : orders.length === 0 ? (
          <p className="empty-text">No orders found.</p>
        ) : (
          orders.map((order) => (
            <div key={order.id} className="order-card" data-aos="fade-up">
              <div className="order-header">
                <span className="order-id">Order #{order.id}</span>
                {user.role === "ADMIN" && (
                  <span className="user-name">
                    {order.userName || order.user?.name}
                    
                  </span>
                )}
                <span className="total-price">₹{order.totalPrice}</span>
              </div>
              <div className="items-list">
                {order.items.map((item, idx) => (
                  <div key={idx} className="item-row">
                    <span>{item.itemName}</span>
                    <span>
                      {item.quantity} x ₹{item.price} = ₹
                      {item.price * item.quantity}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
