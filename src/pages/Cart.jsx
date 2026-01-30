import { useNavigate } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import Button from "../components/Button";
import { useCart } from "../context/CartContext";

function Cart() {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  const handlePurchase = () => {
    if (cart.length === 0) {
      alert("Cart is empty");
      return;
    }
    navigate("/addresses");
  };

  return (
    <div className="page-container">
      <div style={styles.header}>
        <h2 style={styles.title}>Shopping Cart</h2>
        <span style={styles.badge}>{cart.length} item{cart.length !== 1 ? "s" : ""}</span>
      </div>

      {cart.length === 0 ? (
        <div style={styles.emptyCart}>
          <p style={styles.emptyText}>Your cart is empty</p>
          <p style={styles.emptySubtext}>Add some products to get started</p>
        </div>
      ) : (
        <>
          <div className="products-grid">
            {cart.map((item, index) => (
              <ProductCard key={index} product={item} onAdd={() => {}} />
            ))}
          </div>

          <div style={styles.summary}>
            <div style={styles.summaryContent}>
              <div style={styles.summaryRow}>
                <span style={styles.summaryLabel}>Items ({cart.length}):</span>
                <span style={styles.summaryValue}>₹ {totalPrice.toLocaleString()}</span>
              </div>
              <div style={styles.divider}></div>
              <div style={styles.summaryRow}>
                <span style={styles.totalLabel}>Total:</span>
                <span style={styles.totalValue}>₹ {totalPrice.toLocaleString()}</span>
              </div>
            </div>
            <div style={styles.actions}>
              <Button label="Continue Shopping" onClick={() => navigate("/")} variant="secondary" />
              <Button label="Proceed to Checkout" onClick={handlePurchase} />
            </div>
            <button style={styles.clearBtn} onClick={clearCart}>
              Clear Cart
            </button>
          </div>
        </>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: "40px 40px",
    maxWidth: "1400px",
    margin: "0 auto",
    width: "100%",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "30px",
    paddingBottom: "20px",
    borderBottom: "2px solid var(--border-color)",
  },
  title: {
    fontSize: "32px",
    fontWeight: "700",
    color: "var(--primary-color)",
    margin: 0,
  },
  badge: {
    background: "var(--accent-color)",
    color: "white",
    padding: "6px 12px",
    borderRadius: "20px",
    fontSize: "14px",
    fontWeight: "600",
  },
  emptyCart: {
    textAlign: "center",
    padding: "80px 20px",
    color: "var(--text-secondary)",
  },
  emptyIcon: {
    fontSize: "64px",
    margin: 0,
  },
  emptyText: {
    fontSize: "20px",
    fontWeight: "600",
    margin: "20px 0 8px 0",
    color: "var(--primary-color)",
  },
  emptySubtext: {
    fontSize: "14px",
    margin: 0,
  },
  list: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: "24px",
    marginBottom: "40px",
  },
  summary: {
    background: "var(--white)",
    borderRadius: "12px",
    padding: "32px",
    boxShadow: "var(--shadow-md)",
    maxWidth: "380px",
    marginLeft: "auto",
    border: "1px solid var(--border-color)",
  },
  summaryContent: {
    marginBottom: "24px",
  },
  summaryRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "12px",
    fontSize: "14px",
  },
  summaryLabel: {
    color: "var(--text-secondary)",
    fontWeight: "500",
  },
  summaryValue: {
    color: "var(--text-primary)",
    fontWeight: "600",
  },
  divider: {
    height: "1px",
    background: "var(--border-color)",
    margin: "16px 0",
  },
  totalLabel: {
    color: "var(--primary-color)",
    fontWeight: "700",
    fontSize: "16px",
  },
  totalValue: {
    color: "var(--accent-color)",
    fontWeight: "700",
    fontSize: "18px",
  },
  actions: {
    display: "flex",
    gap: "12px",
    flexDirection: "column",
  },
  clearBtn: {
    marginTop: "12px",
    padding: "10px 16px",
    background: "transparent",
    color: "var(--text-light)",
    border: "1px solid var(--border-color)",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "500",
    transition: "all 0.3s ease",
  },
};

export default Cart;
