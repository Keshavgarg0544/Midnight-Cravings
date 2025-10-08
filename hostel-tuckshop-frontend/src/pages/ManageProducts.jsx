import React, { useEffect, useState } from "react";
import api from "../api";

export default function ManageProducts() {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);

  const fetchProducts = async () => {
    try {
      const res = await api.get("/items");
      setProducts(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch products: " + (err.response?.data || err.message));
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleEditClick = (product) => {
    setEditingProduct(product);
    setTimeout(() => {
      document
        .querySelector(".edit-card")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleDeleteClick = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?"))
      return;
    try {
      await api.delete(`/items/${id}`);
      alert("Product deleted successfully!");
      fetchProducts();
    } catch (err) {
      console.error(err);
      alert("Failed to delete product: " + (err.response?.data || err.message));
    }
  };

  const handleChange = (field, value) => {
    setEditingProduct({ ...editingProduct, [field]: value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/items/${editingProduct.id}`, {
        name: editingProduct.name,
        price: parseFloat(editingProduct.price),
        quantity: parseInt(editingProduct.quantity),
        imageUrl: editingProduct.imageUrl || "default-product.png",
      });
      alert("Product updated successfully!");
      setEditingProduct(null);
      fetchProducts();
    } catch (err) {
      console.error(err);
      alert("Failed to update product: " + (err.response?.data || err.message));
    }
  };

  return (
    <div className="manage-products-page">
      <style>{`
        body {
          font-family: 'Poppins', sans-serif;
          background-color: #f9fafb;
          margin: 0;
          padding: 0;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 30px 20px;
        }

        h2 {
          font-size: 28px;
          font-weight: 700;
          color: #111827;
          text-align: center;
          margin-bottom: 30px;
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 20px;
        }

        .product-card {
          background: #fff;
          border-radius: 12px;
          padding: 15px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.05);
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          position: relative;
          transition: all 0.3s ease;
        }

        /* Highlight editing product card */
        .product-card.editing {
          border: 2px solid #4f46e5;
          box-shadow: 0 0 15px rgba(79, 70, 229, 0.7);
        }

        /* Editing badge on card */
        .editing-badge {
          position: absolute;
          top: 8px;
          right: 8px;
          background-color: #4f46e5;
          color: #fff;
          padding: 3px 10px;
          border-radius: 12px;
          font-size: 12px;
          font-weight: 700;
          user-select: none;
        }

        .product-card img {
          width: 100px;
          height: 100px;
          object-fit: cover;
          border-radius: 10px;
          margin-bottom: 10px;
        }

        .product-card h3 {
          font-size: 16px;
          font-weight: 600;
          margin-bottom: 5px;
          color: #111827;
        }

        .product-card p {
          font-size: 14px;
          color: #555;
          margin: 2px 0;
        }

        .btn-row {
          display: flex;
          gap: 10px;
          margin-top: 10px;
        }

        .btn-edit {
          background-color: #4f46e5;
          color: #fff;
          border: none;
          padding: 6px 12px;
          border-radius: 6px;
          cursor: pointer;
          font-weight: bold;
          transition: background-color 0.3s ease;
        }

        .btn-edit:hover {
          background-color: #4338ca;
        }

        .btn-delete {
          background-color: #dc3545;
          color: #fff;
          border: none;
          padding: 6px 12px;
          border-radius: 6px;
          cursor: pointer;
          font-weight: bold;
          transition: background-color 0.3s ease;
        }

        .btn-delete:hover {
          background-color: #b02a37;
        }

        .edit-card {
          margin-top: 30px;
          padding: 20px;
          border-radius: 12px;
          background: #fff;
          box-shadow: 0 4px 15px rgba(0,0,0,0.1);
          max-width: 500px;
          margin-left: auto;
          margin-right: auto;
          animation: fadeInUp 0.5s ease forwards;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .edit-card h3 {
          margin-bottom: 15px;
          font-size: 20px;
          font-weight: 600;
          text-align: center;
          color: #4f46e5;
        }

        .edit-card form {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .edit-card input {
          padding: 10px;
          font-size: 14px;
          border: 1px solid #d1d5db;
          border-radius: 6px;
          outline: none;
          transition: border-color 0.3s ease;
        }

        .edit-card input:focus {
          border-color: #4f46e5;
          box-shadow: 0 0 5px rgba(79, 70, 229, 0.5);
        }

        .edit-btn-row {
          display: flex;
          gap: 10px;
          margin-top: 10px;
        }

        .btn-save {
          background-color: #4f46e5;
          color: #fff;
          border: none;
          padding: 10px;
          border-radius: 6px;
          font-weight: bold;
          cursor: pointer;
          flex: 1;
          transition: background-color 0.3s ease;
        }

        .btn-save:hover {
          background-color: #4338ca;
        }

        .btn-cancel {
          background-color: #6b7280;
          color: #fff;
          border: none;
          padding: 10px;
          border-radius: 6px;
          font-weight: bold;
          cursor: pointer;
          flex: 1;
          transition: background-color 0.3s ease;
        }

        .btn-cancel:hover {
          background-color: #4b5563;
        }
      `}</style>

      <div className="container">
        <h2>📦 Manage Products</h2>

        <div className="products-grid">
          {products.map((p) => (
            <div
              key={p.id}
              className={`product-card ${
                editingProduct?.id === p.id ? "editing" : ""
              }`}
            >
              <img
                src={p.imageUrl || "/images/default-product.png"}
                alt={p.name}
              />
              <h3>{p.name}</h3>
              <p>Price: ₹{p.price}</p>
              <p>Quantity: {p.quantity}</p>

              {/* Editing Badge */}
              {editingProduct?.id === p.id && (
                <div className="editing-badge">Editing</div>
              )}

              <div className="btn-row">
                <button className="btn-edit" onClick={() => handleEditClick(p)}>
                  ✏ Edit
                </button>
                <button
                  className="btn-delete"
                  onClick={() => handleDeleteClick(p.id)}
                >
                  🗑 Delete
                </button>
              </div>
            </div>
          ))}
        </div>

        {editingProduct && (
          <div className="edit-card" tabIndex={-1}>
            <h3>
              ✏ Editing: <span>{editingProduct.name}</span>
            </h3>
            <form onSubmit={handleUpdate}>
              <input
                type="text"
                value={editingProduct.name}
                onChange={(e) => handleChange("name", e.target.value)}
                placeholder="Product Name"
                required
              />
              <input
                type="number"
                value={editingProduct.price}
                onChange={(e) => handleChange("price", e.target.value)}
                placeholder="Price"
                min="0"
                step="0.01"
                required
              />
              <input
                type="number"
                value={editingProduct.quantity}
                onChange={(e) => handleChange("quantity", e.target.value)}
                placeholder="Quantity"
                min="0"
                required
              />
              <input
                type="text"
                value={editingProduct.imageUrl || ""}
                onChange={(e) => handleChange("imageUrl", e.target.value)}
                placeholder="Image filename (optional)"
              />
              <div className="edit-btn-row">
                <button type="submit" className="btn-save">
                  ✅ Save Changes
                </button>
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={() => setEditingProduct(null)}
                >
                  ❌ Cancel
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
