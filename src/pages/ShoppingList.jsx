import { useEffect, useState } from "react";
import Button from "../components/Button";

function ShoppingList() {
  const [items, setItems] = useState([]);
  const [text, setText] = useState("");

  // Load from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("shoppingList")) || [];
    setItems(saved);
  }, []);

  // Save to localStorage
  const saveItems = (data) => {
    localStorage.setItem("shoppingList", JSON.stringify(data));
  };

  const addItem = () => {
    if (!text.trim()) return;

    const updated = [...items, { id: Date.now(), text, completed: false }];
    setItems(updated);
    saveItems(updated);
    setText("");
  };

  const toggleItem = (id) => {
    const updated = items.map((i) =>
      i.id === id ? { ...i, completed: !i.completed } : i
    );
    setItems(updated);
    saveItems(updated);
  };

  const removeItem = (id) => {
    const updated = items.filter((i) => i.id !== id);
    setItems(updated);
    saveItems(updated);
  };

  const clearCompleted = () => {
    const updated = items.filter((i) => !i.completed);
    setItems(updated);
    saveItems(updated);
  };

  const completedCount = items.filter((i) => i.completed).length;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>Shopping List</h2>
        <span style={styles.badge}>{items.length} item{items.length !== 1 ? "s" : ""}</span>
      </div>

      <div style={styles.inputCard}>
        <div style={styles.inputGroup}>
          <input
            placeholder="Add new item..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && addItem()}
            style={styles.input}
          />
          <button
            style={styles.addBtn}
            onClick={addItem}
          >
            Add
          </button>
        </div>
      </div>

      {items.length === 0 ? (
        <div style={styles.emptyState}>
          <p>Your shopping list is empty</p>
          <p style={styles.emptySubtext}>Add items to get started</p>
        </div>
      ) : (
        <>
          <div style={styles.listCard}>
            <div style={styles.listHeader}>
              <h3 style={styles.listTitle}>Items</h3>
              {completedCount > 0 && (
                <button
                  style={styles.clearBtn}
                  onClick={clearCompleted}
                >
                  Clear Completed
                </button>
              )}
            </div>

            <div style={styles.list}>
              {items.map((item) => (
                <div
                  key={item.id}
                  style={{
                    ...styles.item,
                    ...(item.completed ? styles.itemCompleted : {}),
                  }}
                >
                  <div style={styles.itemContent}>
                    <input
                      type="checkbox"
                      checked={item.completed}
                      onChange={() => toggleItem(item.id)}
                      style={styles.checkbox}
                    />
                    <span
                      style={{
                        ...styles.itemText,
                        ...(item.completed ? styles.itemTextCompleted : {}),
                      }}
                    >
                      {item.text}
                    </span>
                  </div>
                  <button
                    style={styles.deleteBtn}
                    onClick={() => removeItem(item.id)}
                  >
                    🗑️
                  </button>
                </div>
              ))}
            </div>

            {items.length > 0 && (
              <div style={styles.stats}>
                <span style={styles.statText}>
                  {items.length - completedCount} of {items.length} items left
                </span>
                <div style={styles.progressBar}>
                  <div
                    style={{
                      ...styles.progressFill,
                      width: `${(completedCount / items.length) * 100}%`,
                    }}
                  ></div>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: "30px 40px",
    maxWidth: "600px",
    margin: "0 auto",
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
  inputCard: {
    background: "white",
    borderRadius: "10px",
    padding: "20px",
    boxShadow: "var(--shadow-md)",
    marginBottom: "20px",
  },
  inputGroup: {
    display: "flex",
    gap: "8px",
  },
  input: {
    flex: 1,
    padding: "12px",
    border: "2px solid var(--border-color)",
    borderRadius: "6px",
    fontSize: "14px",
    fontFamily: "inherit",
    transition: "border-color 0.3s ease",
  },
  addBtn: {
    padding: "12px 20px",
    background: "var(--accent-color)",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "14px",
    transition: "all 0.3s ease",
    whiteSpace: "nowrap",
  },
  emptyState: {
    textAlign: "center",
    padding: "80px 20px",
    color: "var(--text-secondary)",
  },
  emptyIcon: {
    fontSize: "48px",
    margin: 0,
  },
  emptySubtext: {
    fontSize: "12px",
    margin: "8px 0 0 0",
  },
  listCard: {
    background: "white",
    borderRadius: "10px",
    padding: "20px",
    boxShadow: "var(--shadow-md)",
  },
  listHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "16px",
    paddingBottom: "12px",
    borderBottom: "1px solid var(--border-color)",
  },
  listTitle: {
    fontSize: "16px",
    fontWeight: "600",
    color: "var(--primary-color)",
    margin: 0,
  },
  clearBtn: {
    padding: "6px 12px",
    background: "transparent",
    color: "var(--text-secondary)",
    border: "1px solid var(--border-color)",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "12px",
    fontWeight: "500",
    transition: "all 0.3s ease",
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  item: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px",
    background: "var(--light-bg)",
    borderRadius: "6px",
    transition: "all 0.3s ease",
  },
  itemCompleted: {
    background: "rgba(192, 57, 43, 0.05)",
    opacity: 0.7,
  },
  itemContent: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    flex: 1,
  },
  checkbox: {
    width: "18px",
    height: "18px",
    cursor: "pointer",
    accentColor: "var(--accent-color)",
  },
  itemText: {
    fontSize: "14px",
    color: "var(--text-primary)",
    fontWeight: "500",
  },
  itemTextCompleted: {
    textDecoration: "line-through",
    color: "var(--text-secondary)",
    fontWeight: "400",
  },
  deleteBtn: {
    background: "transparent",
    border: "none",
    cursor: "pointer",
    fontSize: "16px",
    padding: "4px 8px",
    transition: "transform 0.2s ease",
  },
  stats: {
    marginTop: "16px",
    paddingTop: "16px",
    borderTop: "1px solid var(--border-color)",
  },
  statText: {
    fontSize: "12px",
    color: "var(--text-secondary)",
    display: "block",
    marginBottom: "8px",
  },
  progressBar: {
    width: "100%",
    height: "4px",
    background: "var(--border-color)",
    borderRadius: "2px",
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    background: "var(--accent-color)",
    transition: "width 0.3s ease",
  },
};

export default ShoppingList;
