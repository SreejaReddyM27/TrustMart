import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";
import "../styles/navbar.css";

function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const { cart, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    clearCart();
    navigate("/");
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const isStaff = user && (user.role === "admin" || user.role === "manager" || user.role === "vendor");

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ color: "var(--primary)" }}
          >
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
            <line x1="8" y1="21" x2="16" y2="21" />
            <line x1="12" y1="17" x2="12" y2="21" />
          </svg>
          <span style={{ fontWeight: 800, color: "var(--primary)" }}>TrustMart</span>
        </Link>
      </div>

      <ul className="navbar-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/products">Products</Link></li>

        {user && (user.role === "admin" || user.role === "manager" || user.role === "vendor") && (
          <li>
            <Link to={user.role === "admin" ? "/admin/dashboard" : "/vendor/dashboard"}>
              Dashboard
            </Link>
          </li>
        )}

        {user && (user.role === "user" || user.role === "customer") && (
          <li><Link to="/orders">My Orders</Link></li>
        )}

        {!isStaff && (
          <li>
            <Link to="/cart" className="cart-link">
              Cart
              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </Link>
          </li>
        )}

        {user ? (
          <li className="user-section">
            <span className="username">Hi, {user.name.split(" ")[0]}</span>
            <button onClick={handleLogout} className="btn-logout">Logout</button>
          </li>
        ) : (
          <>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/register" className="btn-register-nav">Register</Link></li>
          </>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;