function TextInput({ type, label, ...rest }) {
  return (
    <div className="space-y-2">
      <label htmlFor={`lws-${label}`}>{label}</label>
      <input
        required
        className="text-input"
        type={type}
        id={`lws-${label}`}
        name={label}
        {...rest}
      />
    </div>
  );
}
export default TextInput;
