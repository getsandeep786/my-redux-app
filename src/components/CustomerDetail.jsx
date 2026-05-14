import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import CustomerForm from "./CustomerForm";
 
function CustomerDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
 
  // useSelector finds the specific customer from the store by URL id
  const customer = useSelector((state) =>
    state.customers.find((c) => String(c.id) === id)
  );
 
  if (!customer) {
    return (
      <div style={styles.page}>
        <div style={styles.notFound}>
          <p style={styles.notFoundText}>Customer not found.</p>
          <button style={styles.backBtn} onClick={() => navigate("/")}>
            ← Back to list
          </button>
        </div>
      </div>
    );
  }
 
  return (
    <div style={styles.page}>
      <CustomerForm
        customer={customer}
        onBack={() => navigate("/")}
      />
    </div>
  );
}
 
const styles = {
  page: {
    minHeight: "100vh",
    background: "#f9fafb",
    padding: "40px 24px",
    fontFamily: "system-ui, sans-serif",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
  },
  notFound: {
    textAlign: "center",
    paddingTop: "60px",
  },
  notFoundText: {
    fontSize: "16px",
    color: "#6b7280",
    marginBottom: "16px",
  },
  backBtn: {
    background: "none",
    border: "none",
    fontSize: "14px",
    color: "#2563eb",
    cursor: "pointer",
    padding: "6px 0",
    fontWeight: "500",
  }
};
 
export default CustomerDetail;