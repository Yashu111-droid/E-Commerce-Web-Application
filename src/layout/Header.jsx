import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Header() {
  const { cart } = useCart();

  return (
    <header className="site-header">
      <Link to="/" className="brand">
        <div>
          <h1 className="brand__name">UNIFIED</h1>
          <p className="brand__tag">Premium Store</p>
        </div>
      </Link>
      <Link to="/cart" className="cart-link">
        <span>
          Cart
          {cart.length > 0 && <span className="cart-badge">{cart.length}</span>}
        </span>
      </Link>
    </header>
  );
}

export default Header;
