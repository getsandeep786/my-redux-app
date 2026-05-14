import { useState } from "react";
import { useDispatch } from "react-redux";
import { addCustomer } from "../store/customersSlice";
import Field from "./Field";
 
function AddCustomer() {
  const dispatch = useDispatch();
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [errors, setErrors] = useState({});
 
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
 
  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    // dispatch sends the action to the Redux store
    // addCustomer({ ...form, id: Date.now() }) creates: { type: "customers/addCustomer", payload: { ...form, id: ... } }
    dispatch(addCustomer({ ...form, id: Date.now() }));
    setForm({ name: "", email: "", phone: "" });
  };
 
  return (
    <div style={styles.card}>
      <h2 style={styles.heading}>Add New Customer</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <Field
          label="Full Name"
          name="name"
          value={form.name}
          editing={true}
          onChange={handleChange}
          error={errors.name}
          placeholder="e.g. Ravi Kumar"
        />
        <Field
          label="Email"
          name="email"
          type="email"
          value={form.email}
          editing={true}
          onChange={handleChange}
          error={errors.email}
          placeholder="e.g. ravi@example.com"
        />
        <Field
          label="Phone"
          name="phone"
          value={form.phone}
          editing={true}
          onChange={handleChange}
          error={errors.phone}
          placeholder="e.g. 98765 43210"
        />
        <button type="submit" style={styles.button}>
          Add Customer
        </button>
      </form>
    </div>
  );
}
 
const styles = {
  card: {
    background: "#fff",
    borderRadius: "12px",
    border: "1px solid #e5e7eb",
    padding: "24px",
    maxWidth: "480px",
    width: "100%",
  },
  heading: {
    fontSize: "18px",
    fontWeight: "600",
    marginBottom: "20px",
    color: "#111827",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  button: {
    marginTop: "4px",
    padding: "10px 16px",
    background: "#2563eb",
    color: "#fff",
    fontSize: "14px",
    fontWeight: "500",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  },
};
 
export default AddCustomer;