import { useEffect, useState, useMemo } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import feather from "feather-icons";
import api from "../api";
import ProductCard from "../components/ProductCard";

export default function Products({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    AOS.init({ duration: 800, easing: "ease-in-out", once: true });
    feather.replace();
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get("/items");
        setProducts(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300); 

    return () => clearTimeout(handler);
  }, [search]);

  const filteredProducts = useMemo(() => {
    const term = debouncedSearch.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        (p.category && p.category.toLowerCase().includes(term)) ||
        (p.description && p.description.toLowerCase().includes(term))
    );
  }, [debouncedSearch, products]);

  return (
    <div className="products-page">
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

        .search-bar {
          max-width: 800px;
          margin: 2rem auto;
          display: flex;
          justify-content: center;
          width: 90%;
          position: relative;
        }
        .search-bar input {
          width: 100%;
          padding: 0.75rem 3rem 0.75rem 1rem;
          font-size: 1rem;
          border: 1px solid #d1d5db;
          border-radius: 0.75rem;
          outline: none;
          transition: all 0.3s ease;
        }
        .search-bar input:focus {
          border-color: #4f46e5;
          box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.2);
        }
        .search-bar .clear-btn {
          position: absolute;
          right: 0.75rem;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          cursor: pointer;
          font-size: 1rem;
          color: #9ca3af;
        }

        .product-grid {
          max-width: 1200px;
          margin: 2rem auto 4rem auto;
          padding: 0 1rem;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 1.5rem;
          justify-items: center;
        }
        .product-grid > * {
          width: 100%;
          max-width: 280px;
        }

        .no-products {
          text-align: center;
          padding: 4rem 1rem;
          color: #6b7280;
          font-weight: bold;
          font-size: 1.25rem;
        }

        .result-count {
          text-align: center;
          color: #4b5563;
          margin-bottom: 1rem;
        }
      `}</style>

      <section className="hero" data-aos="fade-up">
        <h1>
          Our <span>Snack Collection</span>
        </h1>
        <p data-aos-delay="100">
          Explore all of our delicious, handpicked snacks from around the globe.
        </p>
      </section>

      <section className="search-bar" data-aos="fade-up">
        <input
          type="text"
          placeholder="Search snacks by name, category, or description..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        {search && (
          <button className="clear-btn" onClick={() => setSearch("")}>
            ✕
          </button>
        )}
      </section>

      {debouncedSearch && (
        <div className="result-count">
          {filteredProducts.length} snack(s) found
        </div>
      )}

      {filteredProducts.length === 0 ? (
        <p className="no-products">😢 No snacks found</p>
      ) : (
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
            />
          ))}
        </div>
      )}
    </div>
  );
}
