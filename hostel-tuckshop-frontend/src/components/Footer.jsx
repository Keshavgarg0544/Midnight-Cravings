import React from "react";

export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.topGrid}>
          <div>
            <div style={styles.logo}>
              <span style={styles.logoIcon}>📦</span>
              <span style={styles.logoText}>MidnightCravings</span>
            </div>
            <p style={styles.description}>
              Bringing the world's most delicious snacks to your doorstep since
              2018.
            </p>
            <div style={styles.socials}>
              <a href="#" style={styles.socialIcon}>
                👍
              </a>
              <a href="#" style={styles.socialIcon}>
                🐦
              </a>
              <a href="#" style={styles.socialIcon}>
                📸
              </a>
              <a href="#" style={styles.socialIcon}>
                ▶️
              </a>
            </div>
          </div>

          <div>
            <h3 style={styles.sectionTitle}>Shop</h3>
          
            <ul style={styles.list} >
              {[
                "All Products",
                "Sweet Snacks",
                "Savory Snacks",
                "International",
                "Healthy Options",
              ].map((item, i) => (
                <li key={i} style={styles.listItem}>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 style={styles.sectionTitle}>Company</h3>
            <ul style={styles.list}>
              {["About Us", "Our Story", "Careers", "Press", "Blog"].map(
                (item, i) => (
                  <li key={i} style={styles.listItem}>
                    {item}
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h3 style={styles.sectionTitle}>Help</h3>
            <ul style={styles.list}>
              {[
                "FAQs",
                "Shipping",
                "Returns",
                "Contact Us",
                "Privacy Policy",
              ].map((item, i) => (
                <li key={i} style={styles.listItem}>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div style={styles.bottom}>
          <p style={styles.bottomText}>
            &copy; 2023 MidnightCravings. All rights reserved.
          </p>
          <div style={styles.security}>
            <div style={styles.secItem}>💳 Secure Payments</div>
            <div style={styles.secItem}>🛡️ SSL Encryption</div>
          </div>
        </div>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: "#111827",
    color: "#9ca3af",
    padding: "4rem 2rem",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
  },
  topGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "2rem",
    marginBottom: "2rem",
  },
  logo: {
    display: "flex",
    alignItems: "center",
    marginBottom: "1rem",
  },
  logoIcon: {
    fontSize: "1.5rem",
  },
  logoText: {
    marginLeft: "0.5rem",
    fontWeight: 700,
    color: "#fff",
    fontSize: "1.25rem",
  },
  description: {
    fontSize: "0.875rem",
    marginBottom: "1rem",
  },
  socials: {
    display: "flex",
    gap: "0.5rem",
  },
  socialIcon: {
    fontSize: "1.25rem",
    color: "#9ca3af",
    textDecoration: "none",
  },
  sectionTitle: {
    fontSize: "0.875rem",
    fontWeight: 700,
    color: "#fff",
    marginBottom: "1rem",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  listItem: {
    marginBottom: "0.5rem",
    fontSize: "0.875rem",
    cursor: "pointer",
  },
  bottom: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    borderTop: "1px solid #1f2937",
    paddingTop: "1.5rem",
    gap: "0.75rem",
  },
  bottomText: {
    fontSize: "0.875rem",
  },
  security: {
    display: "flex",
    gap: "1.5rem",
    fontSize: "0.875rem",
  },
  secItem: {
    display: "flex",
    alignItems: "center",
    gap: "0.25rem",
  },
};
