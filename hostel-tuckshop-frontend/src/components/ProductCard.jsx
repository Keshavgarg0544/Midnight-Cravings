import { useEffect, useState } from "react";
import feather from "feather-icons";

export default function ProductCard({ product, addToCart, delay }) {
  const isOutOfStock = product.quantity === 0;
  const isLowStock = !isOutOfStock && product.quantity < 3;
  const [added, setAdded] = useState(false);

  useEffect(() => {
    feather.replace();
  }, []);

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div
      className={`product-card ${isOutOfStock ? "out-of-stock" : ""}`}
      style={{ animationDelay: `${delay || 0}ms` }}
    >
      <style>{`
        @keyframes smoothAppear {
          0% { opacity: 0; transform: scale(0.98); }
          100% { opacity: 1; transform: scale(1); }
        }
        .product-card {
          background: white;
          border-radius: 1rem;
          box-shadow: 0 4px 12px rgba(0,0,0,0.08);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          max-width: 280px;
          width: 100%;
          opacity: 0;
          animation: smoothAppear 0.5s ease-out forwards;
          transition: transform 0.35s cubic-bezier(0.22,1,0.36,1),
                      box-shadow 0.35s cubic-bezier(0.22,1,0.36,1);
          cursor: pointer;
          position: relative;
        }
        .product-card:hover { transform: scale(1.015); box-shadow: 0 12px 30px rgba(0,0,0,0.1); }

        /* Dim card and grayscale image when out of stock */
        .product-card.out-of-stock { opacity: 0.6; cursor: not-allowed; }
        .product-card.out-of-stock:hover { transform: none; box-shadow: 0 4px 12px rgba(0,0,0,0.08); }
        .product-card.out-of-stock .product-image img { filter: grayscale(100%); }

        .product-image { position: relative; height: 12rem; overflow: hidden; }
        .product-image img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s ease-out, filter 0.3s ease; }
        .product-card:not(.out-of-stock):hover .product-image img { transform: scale(1.04); }

        .badge { position: absolute; top: 0.75rem; left: 0.75rem; padding: 0.25rem 0.5rem; border-radius: 0.5rem; font-size: 0.7rem; font-weight: 700; color: white; text-transform: uppercase; box-shadow: 0 2px 6px rgba(0,0,0,0.15); }
        .badge.out { background-color: #ef4444; }
        .badge.low { background-color: #f59e0b; }

        .product-info { padding: 1rem; display: flex; flex-direction: column; gap: 0.5rem; }
        .product-info h3 { font-size: 1.1rem; font-weight: 700; color: #111827; margin: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .product-info p { font-size: 0.9rem; color: #6b7280; margin: 0; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }

        .product-footer { margin-top: 0.5rem; display: flex; justify-content: space-between; align-items: center; }
        .product-price { font-size: 1.1rem; font-weight: 700; color: #111827; }

        .cart-btn {
          width: 40px; height: 40px; display: flex; align-items: center; justify-content: center;
          background: #e0e7ff;
          color: #4f46e5;
          border-radius: 50%; border: none; cursor: pointer;
          transition: transform 0.25s ease, background 0.3s ease;
        }
        .cart-btn:hover { transform: scale(1.08); background: #c7d2fe; }

        /* Disabled cart button */
        .cart-btn.disabled,
        .cart-btn:disabled {
          background: #e5e7eb;
          color: #9ca3af;
          cursor: not-allowed;
        }
        .cart-btn.disabled:hover,
        .cart-btn:disabled:hover {
          transform: none;
          background: #e5e7eb;
        }

        .toast {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: #4f46e5;
          color: white;
          padding: 0.4rem 0.8rem;
          border-radius: 0.5rem;
          font-size: 0.75rem;
          font-weight: 600;
          opacity: 0;
          transform: translateY(-10px);
          pointer-events: none;
          transition: all 0.35s ease;
        }
        .toast.show {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>

      <div className="product-image">
        <img
          src={product.imageUrl || "https://via.placeholder.com/300x200"}
          alt={product.name || "Product"}
        />
        {isOutOfStock && <span className="badge out">Out of Stock</span>}
        {isLowStock && <span className="badge low">Low Stock</span>}
      </div>

      <div className="product-info">
        <h3 title={product.name}>{product.name}</h3>
        <p>{product.description || "Delicious snack"}</p>

        <div className="product-footer">
          <span className="product-price">₹{product.price}</span>
          <button
            className={`cart-btn ${isOutOfStock ? "disabled" : ""}`}
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            aria-disabled={isOutOfStock}
          >
            <i data-feather="shopping-cart"></i>
          </button>
        </div>
      </div>

      <div className={`toast ${added ? "show" : ""}`}>Added to Cart ✅</div>
    </div>
  );
}
