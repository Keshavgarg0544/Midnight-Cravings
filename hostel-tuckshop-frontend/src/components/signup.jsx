import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Signup({ onSignup }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await api.post("/auth/signup", {
        name,
        email,
        password,
        role: "USER",
      });
      localStorage.setItem("user", JSON.stringify(res.data.user));
      if (onSignup) onSignup(res.data.user);

      navigate("/login", { state: { email } });
    } catch (err) {
      console.error(err);
      let message = "Signup failed";
      if (err.response?.data) {
        if (typeof err.response.data === "string") {
          message = err.response.data;
        } else if (err.response.data.error) {
          message = err.response.data.error;
        }
      }
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Create Your Account</h2>
        <p style={styles.subtitle}>
          Join us and explore the best snacks worldwide 🌍
        </p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              style={styles.input}
              placeholder="Full Name"
            />
          </div>

          <div style={styles.inputGroup}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={styles.input}
              placeholder="Email Address"
            />
          </div>

          <div style={styles.inputGroup}>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={styles.input}
              placeholder="Create Password"
            />
          </div>

          {error && <p style={styles.error}>{error}</p>}

          <button type="submit" disabled={loading} style={styles.button}>
            {loading ? "Creating Account..." : "Sign Up"}
          </button>
        </form>

        <p style={styles.loginText}>
          Already have an account?{" "}
          <span style={styles.loginLink} onClick={() => navigate("/login")}>
            Log in
          </span>
        </p>

        
       
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #eef2ff 0%, #f5f3ff 100%)",
    padding: "20px",
    fontFamily: "'Inter', sans-serif",
  },
  card: {
    background: "#fff",
    padding: "40px",
    borderRadius: "24px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
    width: "100%",
    maxWidth: "420px",
    textAlign: "center",
    animation: "fadeIn 0.6s ease",
  },
  title: {
    fontSize: "28px",
    fontWeight: "700",
    color: "#111827",
    marginBottom: "10px",
  },
  subtitle: {
    fontSize: "15px",
    color: "#6b7280",
    marginBottom: "25px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
  },
  input: {
    padding: "14px 16px",
    fontSize: "16px",
    borderRadius: "12px",
    border: "1px solid #d1d5db",
    outline: "none",
    transition: "border 0.3s, box-shadow 0.3s",
    fontFamily: "'Inter', sans-serif",
  },
 

  button: {
    padding: "14px",
    borderRadius: "12px",
    border: "none",
    background: "linear-gradient(135deg, #4f46e5, #6366f1)",
    color: "#fff",
    fontWeight: "600",
    fontSize: "16px",
    cursor: "pointer",
    boxShadow: "0 8px 20px rgba(79,70,229,0.3)",
    transition: "transform 0.2s ease, box-shadow 0.3s ease",
  },
  error: {
    color: "#ef4444",
    background: "#fee2e2",
    padding: "8px 12px",
    borderRadius: "8px",
    fontSize: "14px",
  },
  loginText: {
    fontSize: "14px",
    color: "#6b7280",
    marginTop: "16px",
  },
  loginLink: {
    color: "#4f46e5",
    cursor: "pointer",
    fontWeight: "600",
  },
  divider: {
    margin: "20px 0",
    display: "flex",
    alignItems: "center",
    textAlign: "center",
    color: "#9ca3af",
    fontSize: "14px",
    fontWeight: "500",
    position: "relative",
  },
  socialButtons: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  socialButton: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    background: "#fff",
    border: "1px solid #d1d5db",
    borderRadius: "10px",
    padding: "12px",
    cursor: "pointer",
    fontWeight: "500",
    transition: "background 0.3s, transform 0.2s",
  },
  socialIcon: {
    width: "20px",
    height: "20px",
  },
  
};
