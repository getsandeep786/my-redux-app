import { useNavigate } from "react-router-dom";
import CustomerRow from "./CustomerRow";

function CustomerList({ customers }) {

  const navigate = useNavigate();
  
  if (customers.length === 0) {
    return (
      <div style={styles.card}>
        <h2 style={styles.heading}>Customers</h2>
        <div style={styles.empty}>
          <span style={styles.emptyIcon}>👥</span>
          <p style={styles.emptyText}>No customers yet. Add one to get started.</p>
        </div>
      </div>
    );
  }
 
  return (
    <div style={styles.card}>
      <div style={styles.headerRow}>
        <h2 style={styles.heading}>Customers</h2>
        <span style={styles.badge}>{customers.length}</span>
      </div>
      <div style={styles.list}>
        {customers.map((c) => (
          <CustomerRow
            key={c.id}
            customer={c}
            onView={() => navigate(`/customers/${c.id}`)}
          />
        ))}
      </div>
    </div>
  );
}
 
const styles = {
  card: {
    background: "#fff",
    borderRadius: "12px",
    border: "1px solid #e5e7eb",
    padding: "24px",
    maxWidth: "600px",
    width: "100%",
  },
  headerRow: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "16px",
  },
  heading: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#111827",
    margin: 0,
  },
  badge: {
    background: "#eff6ff",
    color: "#2563eb",
    fontSize: "12px",
    fontWeight: "600",
    padding: "2px 8px",
    borderRadius: "99px",
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "2px",
  },
  empty: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "32px 0",
    gap: "8px",
  },
  emptyIcon: { fontSize: "32px" },
  emptyText: { fontSize: "14px", color: "#9ca3af", margin: 0 },
};

export default CustomerList;