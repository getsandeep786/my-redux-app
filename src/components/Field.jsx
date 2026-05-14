function Field({ label, name, type = "text", value, editing, onChange, error, placeholder }) {
  return (
    <div style={fieldStyles.group}>
      <label style={fieldStyles.label}>{label}</label>
      {editing ? (
        <>
          <input
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            style={{ ...fieldStyles.input, ...(error ? fieldStyles.inputError : {}) }}
          />
          {error && <span style={fieldStyles.error}>{error}</span>}
        </>
      ) : (
        <p style={fieldStyles.value}>{value}</p>
      )}
    </div>
  );
}
 
const fieldStyles = {
  group: {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
  label: {
    fontSize: "12px",
    fontWeight: "500",
    color: "#6b7280",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
  },
  value: {
    fontSize: "15px",
    color: "#111827",
    margin: 0,
    padding: "8px 0",
    borderBottom: "1px solid #f3f4f6",
  },
  input: {
    padding: "9px 12px",
    fontSize: "14px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    outline: "none",
    color: "#111827",
  },
  inputError: {
    borderColor: "#ef4444",
  },
  error: {
    fontSize: "12px",
    color: "#ef4444",
  },
};
 
export default Field;