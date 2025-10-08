import { Link, useLocation } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import feather from "feather-icons";

export default function Navbar({ cartCount, user, onLogout }) {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    feather.replace();
  }, [menuOpen, isMobile, userDropdownOpen]);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);

    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    setShowLogoutModal(true);
    setUserDropdownOpen(false);
  };

  const confirmLogout = () => {
    setShowLogoutModal(false);
    onLogout();
  };

  return (
    <>
      <nav style={styles.navbar}>
     
        <Link to="/" style={styles.logo}>
          <i data-feather="box"></i> Midnight
          <span style={styles.logoHighlight}>Cravings</span>
        </Link>

      
        {isMobile && (
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={styles.hamburger}
            aria-label="Toggle menu"
          >
            <i data-feather={menuOpen ? "x" : "menu"}></i>
          </button>
        )}

        <div
          style={{
            ...styles.navLinks,
            ...(isMobile
              ? {
                  maxHeight: menuOpen ? "500px" : "0",
                  opacity: menuOpen ? 1 : 0,
                  overflow: "hidden",
                  flexDirection: "column",
                  width: "100%",
                  transition: "all 0.4s ease",
                  gap: "1rem",
                  marginTop: "0.8rem",
                }
              : {}),
          }}
        >
          <NavItem
            to="/products"
            label="Products"
            active={location.pathname === "/products"}
          />
          <NavItem
            to="/orders"
            label="Orders"
            active={location.pathname === "/orders"}
          />
          {user && user.role === "ADMIN" && (
            <>
              <NavItem
                to="/add-product"
                label="Add Product"
                active={location.pathname === "/add-product"}
              />
              <NavItem
                to="/manage-products"
                label="Manage Products"
                active={location.pathname === "/manage-products"}
              />
            </>
          )}

          <div style={styles.cartUserContainer}>
            <Link to="/checkout" style={styles.cartIcon}>
              <i data-feather="shopping-cart"></i>
              {cartCount > 0 && (
                <span style={styles.cartBadge}>
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>

            {user && (
              <div style={styles.userBadgeContainer} ref={dropdownRef}>
                <div
                  style={styles.userBadge}
                  title={user.name}
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                >
                  <span style={styles.userInitial}>
                    {user.name[0].toUpperCase()}
                  </span>
                </div>

                {userDropdownOpen && (
                  <div style={styles.userDropdown}>
                    <div style={styles.arrow}></div>
                    <div style={styles.userInfoRow}>
                      <strong>Name:</strong> {user.name}
                    </div>
                    <div style={styles.userInfoRow}>
                      <strong>Email:</strong> {user.email}
                    </div>
                    <button style={styles.logoutButton} onClick={handleLogout}>
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </nav>

      {showLogoutModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <h2 style={styles.modalTitle}>Confirm Logout</h2>
            <p style={styles.modalMessage}>Are you sure you want to logout?</p>
            <div style={styles.modalButtons}>
              <button
                style={{ ...styles.modalButton, ...styles.cancelButton }}
                onClick={() => setShowLogoutModal(false)}
              >
                Cancel
              </button>
              <button
                style={{ ...styles.modalButton, ...styles.confirmButton }}
                onClick={confirmLogout}
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}


function NavItem({ to, label, active }) {
  const [hover, setHover] = useState(false);

  return (
    <Link
      to={to}
      style={{
        ...styles.navItem,
        ...(active ? styles.navItemActive : {}),
        ...(hover ? styles.navItemHover : {}),
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {label}
    </Link>
  );
}
const styles = {
  navbar: {
    position: "sticky",
    top: 0,
    zIndex: 1000,
    background: "rgba(255,255,255,0.95)",
    backdropFilter: "blur(16px)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    // padding: "1rem 2rem",
    boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
    flexWrap: "wrap",
    padding: "0.8rem 1rem",
    fontFamily: "'Poppins', sans-serif",
    transition: "all 0.3s ease",
  },
  logo: {
    fontSize: "clamp(1.2rem, 4vw, 1.7rem)",
    fontWeight: 700,
    color: "#111827",
    textDecoration: "none",
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
  },
  logoHighlight: { color: "#6366f1" },
  hamburger: {
    background: "transparent",
    border: "none",
    cursor: "pointer",
    fontSize: "1.8rem",
    display: "flex",
    alignItems: "center",
    zIndex: 1100,
  },
  navLinks: {
    display: "flex",
    alignItems: "center",
    gap: "1.5rem",
  },
  navItem: {
    fontSize: "0.95rem",
    textDecoration: "none",
    color: "#6b7280",
    fontWeight: 500,
    padding: "8px 14px",
    borderRadius: "8px",
    transition: "all 0.3s ease",
    position: "relative",
  },
  navItemHover: {
    background: "#f3f4f6",
    color: "#111827",
  },
  navItemActive: {
    color: "#111827",
    fontWeight: 600,
    "::after": {
      content: '""',
      position: "absolute",
      width: "100%",
      height: "2px",
      bottom: "0",
      left: "0",
      backgroundColor: "#6366f1",
      borderRadius: "2px",
    },
  },
  cartUserContainer: {
    display: "flex",
    alignItems: "center",
    gap: "30px",
  },
  cartIcon: {
    position: "relative",
    fontSize: "1.4rem",
    color: "#4b5563",
    textDecoration: "none",
    display: "flex",
    alignItems: "center",
    transition: "transform 0.2s ease",
  },
  cartBadge: {
    position: "absolute",
    top: "-6px",
    right: "-6px",
    backgroundColor: "#6366f1",
    color: "#fff",
    fontSize: "0.65rem",
    fontWeight: "bold",
    borderRadius: "50%",
    width: "22px",
    height: "22px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 2px 6px rgba(0,0,0,0.25)",
    animation: "pulse 0.5s",
  },
  userBadgeContainer: { position: "relative" },
  userBadge: {
    width: "42px",
    height: "42px",
    borderRadius: "50%",
    background: "linear-gradient(135deg,#6366f1,#4f46e5)",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    boxShadow: "0 4px 14px rgba(0,0,0,0.25)",
    fontWeight: 600,
    fontSize: "1rem",
    transition: "all 0.3s ease",
  },
  userInitial: { userSelect: "none" },
  userDropdown: {
    position: "absolute",
    top: "55px",
    right: "0",
    backgroundColor: "#fff",
    padding: "16px 20px",
    borderRadius: "12px",
    boxShadow: "0 10px 28px rgba(0,0,0,0.18)",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    width: "220px",
    zIndex: 1001,
    transform: "scale(1)",
    opacity: 1,
    transition: "all 0.25s ease",
  },
  arrow: {
    position: "absolute",
    top: "-10px",
    right: "16px",
    width: "0",
    height: "0",
    borderLeft: "8px solid transparent",
    borderRight: "8px solid transparent",
    borderBottom: "10px solid #fff",
  },
  userInfoRow: {
    fontSize: "0.92rem",
    color: "#111827",
    lineHeight: 1.3,
  },
  logoutButton: {
    padding: "6px 12px",
    borderRadius: "8px",
    cursor: "pointer",
    background: "#6366f1",
    color: "#fff",
    border: "none",
    fontSize: "0.9rem",
    fontWeight: 500,
    transition: "all 0.2s ease",
    marginTop: "6px",
  },
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0,0,0,0.4)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2000,
  },
  modal: {
    backgroundColor: "#fff",
    padding: "30px 28px",
    borderRadius: "16px",
    boxShadow: "0 12px 28px rgba(0,0,0,0.25)",
    width: "320px",
    textAlign: "center",
  },
  modalTitle: { fontSize: "1.3rem", marginBottom: "12px", color: "#111827" },
  modalMessage: { fontSize: "1rem", color: "#4b5563", marginBottom: "24px" },
  modalButtons: {
    display: "flex",
    justifyContent: "space-between",
    gap: "12px",
  },
  modalButton: {
    flex: 1,
    padding: "10px 0",
    borderRadius: "12px",
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.2s ease",
    border: "none",
  },
  cancelButton: { background: "#e5e7eb", color: "#111827" },
  confirmButton: {
    background: "linear-gradient(135deg,#6366f1,#4f46e5)",
    color: "#fff",
  },
};
