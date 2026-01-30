import { useState } from "react";
import productsData from "../data/products";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";

function Products() {
  const [products, setProducts] = useState(productsData);
  const [search, setSearch] = useState("");
  const { addToCart } = useCart();

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const refreshProducts = () => {
    setProducts(productsData);
    setSearch("");
  };

  return (
    <div className="page-container" style={{ display: "flex", gap: 30 }}>
      <aside className="search-panel">
        <h3 style={{ margin: "0 0 16px 0", fontSize: 18, fontWeight: 700 }}>Find Products</h3>
        <input
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: 12, border: "2px solid var(--border-color)", borderRadius: 8, width: "100%", marginBottom: 12 }}
        />
        <button onClick={refreshProducts} className="btn btn--primary" style={{ width: "100%", marginBottom: 16, padding: "11px 16px" }}>
          Refresh
        </button>
        <p style={{ fontSize: 13, color: "var(--text-light)", margin: 0, textAlign: "center" }}>
          {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""} found
        </p>
      </aside>

      <main style={{ flex: 1 }}>
        <div className="products-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} onAdd={addToCart} />
            ))
          ) : (
            <div style={{ padding: "60px 20px", textAlign: "center", color: "var(--text-secondary)" }}>
              <p>No products found matching your search.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    gap: "30px",
    padding: "40px 40px",
    maxWidth: "1400px",
    margin: "0 auto",
    width: "100%",
  },
  search: {
    width: "260px",
    flexShrink: 0,
    padding: "24px",
    background: "var(--white)",
    borderRadius: "12px",
    boxShadow: "var(--shadow-md)",
    height: "fit-content",
    position: "sticky",
    top: "100px",
    border: "1px solid var(--border-color)",
  },
  searchTitle: {
    fontSize: "18px",
    fontWeight: "700",
    color: "var(--primary-color)",
    marginBottom: "16px",
    margin: "0 0 16px 0",
  },
  searchInput: {
    padding: "12px",
    border: "2px solid var(--border-color)",
    borderRadius: "8px",
    fontSize: "14px",
    fontFamily: "inherit",
    marginBottom: "12px",
    transition: "all 0.3s ease",
    width: "100%",
  },
  refreshBtn: {
    padding: "11px 16px",
    background: "var(--primary-color)",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
    width: "100%",
    marginBottom: "16px",
    boxShadow: "0 2px 8px rgba(26, 58, 82, 0.15)",
  },
  resultCount: {
    fontSize: "13px",
    color: "var(--text-light)",
    margin: 0,
    textAlign: "center",
  },
  content: {
    flex: 1,
  },
  list: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: "24px",
  },
  emptyState: {
    gridColumn: "1 / -1",
    padding: "60px 20px",
    textAlign: "center",
    color: "var(--text-secondary)",
  },
};

export default Products;
