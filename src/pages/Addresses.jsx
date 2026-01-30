import { useEffect, useState } from "react";
import Button from "../components/Button";

function Addresses() {
  const [addresses, setAddresses] = useState([]);
  const [form, setForm] = useState({
    id: null,
    name: "",
    address: "",
    city: "",
    zip: "",
  });

  // Load from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("addresses")) || [];
    setAddresses(saved);
  }, []);

  // Save to localStorage
  const saveToStorage = (data) => {
    localStorage.setItem("addresses", JSON.stringify(data));
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.name || !form.address || !form.city || !form.zip) {
      alert("Please fill in all fields");
      return;
    }

    let updated;

    if (form.id) {
      // Edit
      updated = addresses.map((a) =>
        a.id === form.id ? form : a
      );
    } else {
      // Add
      updated = [
        ...addresses,
        { ...form, id: Date.now() },
      ];
    }

    setAddresses(updated);
    saveToStorage(updated);
    setForm({ id: null, name: "", address: "", city: "", zip: "" });
  };

  const handleEdit = (address) => {
    setForm(address);
  };

  const handleDelete = (id) => {
    const updated = addresses.filter((a) => a.id !== id);
    setAddresses(updated);
    saveToStorage(updated);
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>Delivery Addresses</h2>
        <span style={styles.badge}>{addresses.length} address{addresses.length !== 1 ? "es" : ""}</span>
      </div>

      {/* Form */}
      <div style={styles.formCard}>
        <h3 style={styles.formTitle}>
          {form.id ? "Edit Address" : "Add New Address"}
        </h3>
        <div style={styles.form}>
          <input
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            style={styles.input}
          />
          <input
            name="address"
            placeholder="Street Address"
            value={form.address}
            onChange={handleChange}
            style={styles.input}
          />
          <div style={styles.rowInputs}>
            <input
              name="city"
              placeholder="City"
              value={form.city}
              onChange={handleChange}
              style={styles.input}
            />
            <input
              name="zip"
              placeholder="Zip Code"
              value={form.zip}
              onChange={handleChange}
              style={styles.input}
            />
          </div>
          <div style={styles.formButtons}>
            <Button
              label={form.id ? "Update Address" : "Add Address"}
              onClick={handleSubmit}
            />
            {form.id && (
              <button
                style={styles.cancelBtn}
                onClick={() => setForm({ id: null, name: "", address: "", city: "", zip: "" })}
              >
                Cancel
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Address List */}
      {addresses.length === 0 ? (
        <div style={styles.emptyState}>
          <p>No addresses saved yet</p>
          <p>Add your first delivery address above</p>
        </div>
      ) : (
        <div style={styles.listContainer}>
          <h3 style={styles.listTitle}>Saved Addresses</h3>
          <div style={styles.list}>
            {addresses.map((addr) => (
              <div key={addr.id} style={styles.addressCard}>
                <div style={styles.addressContent}>
                  <h4 style={styles.addressName}>{addr.name}</h4>
                  <p style={styles.addressText}>{addr.address}</p>
                  <p style={styles.addressText}>
                    {addr.city}, {addr.zip}
                  </p>
                </div>
                <div style={styles.addressActions}>
                  <button
                    style={styles.editBtn}
                    onClick={() => handleEdit(addr)}
                  >
                    Edit
                  </button>
                  <button
                    style={styles.deleteBtn}
                    onClick={() => handleDelete(addr.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: "30px 40px",
    maxWidth: "900px",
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
  formCard: {
    background: "white",
    borderRadius: "10px",
    padding: "25px",
    boxShadow: "var(--shadow-md)",
    marginBottom: "30px",
  },
  formTitle: {
    fontSize: "18px",
    fontWeight: "600",
    color: "var(--primary-color)",
    marginBottom: "20px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  input: {
    padding: "12px",
    border: "2px solid var(--border-color)",
    borderRadius: "6px",
    fontSize: "14px",
    fontFamily: "inherit",
    transition: "border-color 0.3s ease",
  },
  rowInputs: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "12px",
  },
  formButtons: {
    display: "flex",
    gap: "12px",
    marginTop: "8px",
  },
  cancelBtn: {
    padding: "12px 24px",
    background: "transparent",
    color: "var(--text-secondary)",
    border: "2px solid var(--border-color)",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "all 0.3s ease",
    flex: 1,
  },
  emptyState: {
    textAlign: "center",
    padding: "60px 20px",
    color: "var(--text-secondary)",
  },
  listContainer: {
    marginTop: "30px",
  },
  listTitle: {
    fontSize: "18px",
    fontWeight: "600",
    color: "var(--primary-color)",
    marginBottom: "16px",
  },
  list: {
    display: "grid",
    gap: "12px",
  },
  addressCard: {
    background: "white",
    borderRadius: "10px",
    padding: "16px",
    boxShadow: "var(--shadow-sm)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    transition: "all 0.3s ease",
  },
  addressContent: {
    flex: 1,
  },
  addressName: {
    fontSize: "16px",
    fontWeight: "700",
    color: "var(--primary-color)",
    margin: "0 0 8px 0",
  },
  addressText: {
    fontSize: "13px",
    color: "var(--text-secondary)",
    margin: "4px 0",
  },
  addressActions: {
    display: "flex",
    gap: "8px",
  },
  editBtn: {
    padding: "8px 12px",
    background: "var(--primary-color)",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: "600",
    transition: "all 0.3s ease",
  },
  deleteBtn: {
    padding: "8px 12px",
    background: "transparent",
    color: "var(--accent-color)",
    border: "1px solid var(--accent-color)",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "13px",
    fontWeight: "600",
    transition: "all 0.3s ease",
  },
};

export default Addresses;
