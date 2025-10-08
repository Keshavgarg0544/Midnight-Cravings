import { useState } from "react";
import api from "../api";

export default function NewProduct() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState(0);
  const [image, setImage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !price) return alert("Name and Price are required");

    try {
      const res = await api.post("/items", {
        name,
        price: parseFloat(price),
        quantity: parseInt(quantity),
        imageUrl: image || "default-product.png",
      });

      alert(`Product added! ID: ${res.data.id}`);
      setName("");
      setPrice("");
      setQuantity(0);
      setImage("");
    } catch (err) {
      console.error(err);
      alert("Failed to add product: " + (err.response?.data || err.message));
    }
  };

  return (
    <div className="new-product-page">
      <style>{`
        body {
          font-family: 'Poppins', sans-serif;
          background-color: #f9fafb;
          margin: 0;
          padding: 0;
        }
        .container {
          max-width: 500px;
          margin: 50px auto;
          padding: 30px 25px;
          background: #fff;
          border-radius: 12px;
          box-shadow: 0 8px 25px rgba(0,0,0,0.08);
        }
        h2 {
          text-align: center;
          font-size: 28px;
          font-weight: 700;
          color: #111827;
          margin-bottom: 25px;
        }
        form {
          display: flex;
          flex-direction: column;
          gap: 15px;
        }
        input {
          padding: 12px 15px;
          font-size: 16px;
          border-radius: 8px;
          border: 1px solid #d1d5db;
          outline: none;
          transition: all 0.25s ease;
          background-color: #fefefe;
        }
        input:focus {
          border-color: #4f46e5;
          box-shadow: 0 0 0 3px rgba(79,70,229,0.15);
        }
        .kk {
          padding: 12px;
          background: linear-gradient(135deg, #4f46e5, #6366f1);
          color: #fff;
          font-weight: 600;
          font-size: 16px;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.25s ease;
          box-shadow: 0 4px 15px rgba(79,70,229,0.3);
        }
        .kk:hover {
          transform: translateY(-2px) scale(1.02);
          box-shadow: 0 8px 25px rgba(79,70,229,0.4);
        }
      `}</style>

      <div className="container">
        <h2>➕ Add New Product</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Product Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
          <input
            type="number"
            placeholder="Quantity"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
          <input
            type="text"
            placeholder="Image filename (optional)"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />
          <button className="kk"type="submit">Add Product</button>
        </form>
      </div>
    </div>
  );
}
