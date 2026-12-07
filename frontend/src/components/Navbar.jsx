import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <header id="site-header" className="site-header">
      <Link to="/home" id="brand-link" className="brand">
        <span id="coffee-logo" className="coffee-logo">
          BB
        </span>
        <span className="brand-name">Brew Bliss Café</span>
      </Link>

      <nav id="main-nav" className="main-nav" aria-label="Main navigation">
        <Link id="nav-home" to="/home">
          Home
        </Link>
        <Link id="nav-menu" to="/menu">
          Menu
        </Link>
        <Link id="nav-orders" to="/orders">
          My Orders
        </Link>
        <Link id="cart-btn" className="cart-link" to="/cart">
          Cart <span id="cart-count">{cartCount}</span>
        </Link>
        <button id="logout-btn" className="btn btn-secondary" type="button" onClick={handleLogout}>
          Logout
        </button>
      </nav>
    </header>
  );
}
