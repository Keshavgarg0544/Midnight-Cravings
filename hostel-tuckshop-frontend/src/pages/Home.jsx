import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";

export default function Home({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [videoOpen, setVideoOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleStorageChange = () => {
      const savedUser = localStorage.getItem("user");
      setUser(savedUser ? JSON.parse(savedUser) : null);
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get("/items");
        setProducts(res.data.slice(0, 4));
      } catch (err) {
        console.error(err);
      }
    };
    fetchProducts();
  }, []);

  return (
    <>
      <section className="hero-upgrade">
        <div className="hero-wrapper">
          <div className="hero-left">
            <h1>
              Snacks
              <span> Deliver Fast! </span>
              To You
            </h1>
            <p>
              your favorite snacks delivered straight to your hostel room,
              whenever the craving hits.
            </p>

            <div className="hero-rating">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="star">
                  ★
                </span>
              ))}
              <span className="rating-text">4.9/5 (2.3k Reviews)</span>
            </div>
            <div className="hero-buttons">
              <button
                className="btn-primary"
                onClick={() => navigate("/products")}
              >
                Shop Now
              </button>
              <button
                className="btn-outline"
                onClick={() => setVideoOpen(true)}
              >
                ▶ Watch Video
              </button>
              {!user && (
                <button className="btn-auth" onClick={() => navigate("/login")}>
                  Login / Signup
                </button>
              )}
            </div>
          </div>
          <div className="hero-right">
            <img src="/images/chips.png" alt="Snack 1" className="main-snack" />
            <img
              src="/images/popcorn.png"
              alt="Snack 2"
              className="floating one"
            />
            <img
              src="/images/oreo.png"
              alt="Snack 3"
              className="floating two"
            />
          </div>
        </div>
      </section>

      {videoOpen && (
        <div style={styles.modalOverlay} onClick={() => setVideoOpen(false)}>
          <div style={styles.videoModal} onClick={(e) => e.stopPropagation()}>
            <iframe
              width="560"
              height="315"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="Watch Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
            <button style={styles.closeBtn} onClick={() => setVideoOpen(false)}>
              Close
            </button>
          </div>
        </div>
      )}

      <section className="categories">
        <div className="page-wrapper">
          <h2 className="section-title">
            Explore Our <span>Categories</span>
          </h2>
          <p className="section-desc">
            From sweet to savory, we've got all your snack cravings covered.
          </p>
          <div className="categories-grid">
            {[
              { name: "Sweet", icon: "🍭", products: 120 },
              { name: "Savory", icon: "🥨", products: 85 },
              { name: "International", icon: "🌍", products: 200 },
              { name: "Healthy", icon: "🥦", products: 65 },
            ].map((cat, i) => (
              <div key={i} className="category-card">
                <div style={{ fontSize: "2rem" }}>{cat.icon}</div>
                <h3>{cat.name}</h3>
                <p>{cat.products}+ Products</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="featured">
        <div className="page-wrapper">
          <div className="featured-header">
            <h2 className="section-title">
              Featured <span>Products</span>
            </h2>
            <button className="view-all" onClick={() => navigate("/products")}>
              View All Snacks
            </button>
          </div>
          <div className="products-grid">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} addToCart={addToCart} />
            ))}
          </div>
        </div>
      </section>

      <section className="cta">
        <h2>Order Your Midnight Snacks Now!</h2>
        <p>
          Fast delivery straight to your room — satisfy your cravings tonight.
        </p>
        <div className="cta-buttons">
          <button className="btn-white" onClick={() => navigate("/products")}>
            Shop Now
          </button>
          {!user && (
            <button className="btn-white" onClick={() => navigate("/signup")}>
              Sign Up
            </button>
          )}
        </div>
      </section>

      <Footer />

      <style>{`
        body { font-family: 'Poppins', sans-serif; margin: 0; background-color: #f9fafb; line-height: 1.6; scroll-behavior: smooth; }
        .page-wrapper { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
        .hero-upgrade { min-height: 100vh; display: flex; align-items: center; background: linear-gradient(135deg, #eef2ff 0%, #f5f3ff 100%); position: relative; overflow: hidden; }
        .hero-wrapper { display: flex; justify-content: space-between; align-items: center; max-width: 1200px; margin: 0 auto; width: 100%; padding: 2rem; gap: 3rem; }
        .hero-left { flex: 1; animation: fadeInLeft 1s ease forwards; min-width: 280px; }
        .hero-left h1 { font-size: clamp(3rem, 6vw, 4rem); font-weight: 900; line-height: 1.1; margin-bottom: 1rem; color: #111827; }
        .hero-left h1 span { background: linear-gradient(90deg, #6366f1, #4f46e5); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .hero-left p { font-size: 1.2rem; color: #4b5563; margin-bottom: 1.5rem; max-width: 480px; }
        .hero-rating { display: flex; align-items: center; gap: 0.5rem; margin-bottom: 2rem; }
        .hero-rating .star { color: #facc15; font-size: 1.25rem; }
        .hero-rating .rating-text { font-size: 1rem; color: #6b7280; font-weight: 500; }
        .hero-buttons { display: flex; gap: 1rem; flex-wrap: wrap; }
        .btn-primary { padding: 1rem 2.5rem; background: linear-gradient(135deg, #4f46e5, #6366f1); color: #fff; border: none; border-radius: 9999px; font-weight: 700; cursor: pointer; box-shadow: 0 12px 30px rgba(79,70,229,0.35); transition: all 0.3s ease; }
        .btn-primary:hover { transform: translateY(-3px) scale(1.05); box-shadow: 0 16px 40px rgba(79,70,229,0.45); }
        .btn-outline { padding: 1rem 2rem; border: 2px solid #4f46e5; border-radius: 9999px; color: #4f46e5; font-weight: 600; cursor: pointer; background: transparent; display: flex; align-items: center; gap: 0.5rem; transition: all 0.3s ease; }
        .btn-outline:hover { background: #eef2ff; transform: translateY(-2px); }
        .btn-auth { padding: 0.8rem 1.8rem; background: #fff; color: #4f46e5; border: none; border-radius: 9999px; font-weight: 600; cursor: pointer; transition: all 0.3s ease; box-shadow: 0 6px 20px rgba(0,0,0,0.08); }
        .btn-auth:hover { transform: translateY(-2px); box-shadow: 0 10px 25px rgba(0,0,0,0.15); }
        .hero-right { flex: 1; position: relative; display: flex; justify-content: center; align-items: center; min-width: 280px; }
        .main-snack { width: 360px; border-radius: 2rem; box-shadow: 0 25px 50px rgba(0,0,0,0.25); animation: float 5s ease-in-out infinite; z-index: 2; transition: transform 0.4s ease; }
        .main-snack:hover { transform: scale(1.05) rotate(1deg); }
        .floating { position: absolute; width: 180px; border-radius: 1.5rem; box-shadow: 0 15px 35px rgba(0,0,0,0.2); opacity: 0.85; animation: float 6s ease-in-out infinite; }
        .floating.one { top: -40px; left: -60px; transform: rotate(-5deg); }
        .floating.two { bottom: 20px; right: -60px; transform: rotate(8deg); }
        .categories { text-align: center; padding: 5rem 0; }
        .section-title { font-size: 2.25rem; font-weight: 700; margin-bottom: 0.5rem; color: #111827; }
        .section-title span { color: #4f46e5; }
        .section-desc { font-size: 1.1rem; color: #6b7280; margin-bottom: 3rem; }
        .categories-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 2rem; }
        .category-card { background: #fff; padding: 2rem; border-radius: 1rem; box-shadow: 0 4px 10px rgba(0,0,0,0.05); transition: transform 0.2s ease, box-shadow 0.2s ease; }
        .category-card:hover { transform: translateY(-4px); box-shadow: 0 10px 25px rgba(0,0,0,0.1); }
        .featured { padding: 5rem 0; }
        .featured-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; flex-wrap: wrap; gap: 1rem; }
        .view-all { background: transparent; border: 2px solid #4f46e5; color: #4f46e5; padding: 0.5rem 1.5rem; border-radius: 12px; font-weight: 600; cursor: pointer; transition: all 0.3s ease; }
        .view-all:hover { background: #eef2ff; }


       .products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  justify-items: center; 
}

        
        .cta { background-color: #4f46e5; color: #fff; text-align: center; padding: 6rem 1rem; }
        .cta h2 { font-size: 2.25rem; font-weight: 700; margin-bottom: 1rem; }
        .cta p { font-size: 1.1rem; margin-bottom: 2rem; color: #e0e7ff; }
        .cta-buttons { display: flex; justify-content: center; gap: 1rem; flex-wrap: wrap; }
        .btn-white { padding: 1rem 2rem; background: #fff; color: #4f46e5; border: none; border-radius: 12px; font-weight: 600; cursor: pointer; box-shadow: 0 4px 12px rgba(255,255,255,0.3); transition: all 0.3s ease; }
        .btn-white:hover { transform: translateY(-3px); box-shadow: 0 8px 20px rgba(255,255,255,0.4); }
        @keyframes float { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-15px) rotate(2deg); } }
        @keyframes fadeInLeft { from { opacity: 0; transform: translateX(-40px); } to { opacity: 1; transform: translateX(0); } }
        @media (max-width: 768px) { .hero-wrapper { flex-direction: column; text-align: center; gap: 2rem; } .main-snack { width: 80%; } .floating { display: none; } }
      @media (max-width: 768px) {
  .products-grid {
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    justify-items: center;
  }
}

      `}</style>
    </>
  );
}

const styles = {
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0,0,0,0.6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 2000,
  },
  videoModal: {
    background: "#000",
    borderRadius: "12px",
    padding: "1rem",
    maxWidth: "90%",
    maxHeight: "80%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  closeBtn: {
    marginTop: "1rem",
    padding: "0.5rem 1rem",
    border: "none",
    borderRadius: "8px",
    background: "#fff",
    color: "#000",
    cursor: "pointer",
    fontWeight: 600,
  },
};
