function Input({ type, label, name, ...rest }) {
  return (
    <div className="space-y-2">
      <label className="capitalize" htmlFor="name">
        {label}
      </label>
      <input
        required
        className="text-input"
        type={`${type}`}
        id={`input-Book${name}`}
        name={`${name}`}
        {...rest}
      />
    </div>
  );
}

export default Input;
