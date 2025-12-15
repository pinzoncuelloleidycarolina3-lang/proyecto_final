export default function InputField({ label, name, value, onChange, error }) {
  return (
    <div style={{ marginBottom: "12px" }}>
      <label>{label}</label>
      <input
        name={name}
        value={value}
        onChange={onChange}
        style={{
          width: "100%",
          padding: "8px",
          marginTop: "5px",
          borderRadius: "4px",
          border: "1px solid #ccc"
        }}
      />
      {error && <small style={{ color: "red" }}>{error}</small>}
    </div>
  );
}
