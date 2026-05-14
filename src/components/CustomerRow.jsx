function CustomerRow({ customer, onView }) {
  const initials = customer.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
 
  return (
    <div style={styles.row}>
      <div style={styles.avatar}>{initials}</div>
      <div style={styles.info}>
        <p style={styles.name}>{customer.name}</p>
        <p style={styles.meta}>{customer.email}</p>
      </div>
      <p style={styles.phone}>{customer.phone}</p>
      <button style={styles.viewBtn} onClick={onView}>View</button>
    </div>
  );
}

const styles = {
  row: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "10px 8px",
    borderRadius: "8px",
  },
  avatar: {
    width: "38px",
    height: "38px",
    borderRadius: "50%",
    background: "#dbeafe",
    color: "#1d4ed8",
    fontSize: "13px",
    fontWeight: "600",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  info: { flex: 1, minWidth: 0 },
  name: {
    fontSize: "14px",
    fontWeight: "500",
    color: "#111827",
    margin: 0,
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  meta: {
    fontSize: "12px",
    color: "#6b7280",
    margin: 0,
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
  },
  phone: {
    fontSize: "13px",
    color: "#374151",
    margin: 0,
    flexShrink: 0,
  },
  viewBtn: {
    padding: "5px 12px",
    fontSize: "13px",
    fontWeight: "500",
    color: "#2563eb",
    background: "#eff6ff",
    border: "1px solid #bfdbfe",
    borderRadius: "6px",
    cursor: "pointer",
    flexShrink: 0,
  }
};

export default CustomerRow;