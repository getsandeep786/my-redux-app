import { useState } from "react";
import { useDispatch } from "react-redux";
import { updateCustomer } from "../store/customersSlice";
import Field from "./Field";
 
function CustomerForm({ customer, onBack }) {
  const dispatch = useDispatch();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ ...customer });
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);
 
  const initials = customer.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
 
  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = "Invalid email";
    if (!form.phone.trim()) errs.phone = "Phone is required";
    return errs;
  };
 
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };
 
  const handleSave = () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    // dispatch sends updateCustomer action to the store
    // The reducer finds the customer by id and replaces it with the updated form
    dispatch(updateCustomer(form));
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };
 
  const handleCancel = () => {
    setForm({ ...customer });
    setErrors({});
    setEditing(false);
  };
 
  return (
    <div style={styles.card}>
      {/* Top bar */}
      <div style={styles.topBar}>
        <button style={styles.backBtn} onClick={onBack}>
          ← Back
        </button>
        {saved && <span style={styles.savedMsg}>✓ Changes saved</span>}
        {!editing ? (
          <button style={styles.editBtn} onClick={() => setEditing(true)}>
            Edit
          </button>
        ) : (
          <div style={styles.editActions}>
            <button style={styles.cancelBtn} onClick={handleCancel}>Cancel</button>
            <button style={styles.saveBtn} onClick={handleSave}>Save Changes</button>
          </div>
        )}
      </div>
 
      <div style={styles.divider} />
 
      {/* Profile header */}
      <div style={styles.profileHeader}>
        <div style={styles.avatar}>{initials}</div>
        <div>
          <p style={styles.headerName}>{customer.name}</p>
          <p style={styles.headerSub}>Customer Profile</p>
        </div>
      </div>
 
      {/* Fields */}
      <div style={styles.fields}>
        <Field
          label="Full Name"
          name="name"
          value={form.name}
          editing={editing}
          onChange={handleChange}
          error={errors.name}
        />
        <Field
          label="Email"
          name="email"
          type="email"
          value={form.email}
          editing={editing}
          onChange={handleChange}
          error={errors.email}
        />
        <Field
          label="Phone"
          name="phone"
          value={form.phone}
          editing={editing}
          onChange={handleChange}
          error={errors.phone}
        />
      </div>
    </div>
  );
}
 
const styles = {
  card: {
    background: "#fff",
    borderRadius: "16px",
    border: "1px solid #e5e7eb",
    width: "100%",
    maxWidth: "520px",
    overflow: "hidden",
  },
  topBar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "16px 24px",
    gap: "12px",
  },
  backBtn: {
    background: "none",
    border: "none",
    fontSize: "14px",
    color: "#2563eb",
    cursor: "pointer",
    padding: "6px 0",
    fontWeight: "500",
  },
  savedMsg: {
    fontSize: "13px",
    color: "#16a34a",
    flex: 1,
    textAlign: "center",
  },
  editBtn: {
    padding: "7px 18px",
    background: "#2563eb",
    color: "#fff",
    fontSize: "14px",
    fontWeight: "500",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  editActions: {
    display: "flex",
    gap: "8px",
  },
  cancelBtn: {
    padding: "7px 14px",
    background: "#fff",
    color: "#374151",
    fontSize: "14px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    cursor: "pointer",
  },
  saveBtn: {
    padding: "7px 16px",
    background: "#2563eb",
    color: "#fff",
    fontSize: "14px",
    fontWeight: "500",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
  divider: {
    height: "1px",
    background: "#f3f4f6",
  },
  profileHeader: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    padding: "24px 24px 8px",
  },
  avatar: {
    width: "56px",
    height: "56px",
    borderRadius: "50%",
    background: "#dbeafe",
    color: "#1d4ed8",
    fontSize: "18px",
    fontWeight: "600",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  headerName: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#111827",
    margin: 0,
  },
  headerSub: {
    fontSize: "13px",
    color: "#9ca3af",
    margin: 0,
  },
  fields: {
    padding: "16px 24px 28px",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  }
};
 
export default CustomerForm;