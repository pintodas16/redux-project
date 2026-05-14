function SelectInput({ children, title, ...rest }) {
  return (
    <div className="fieldContainer">
      <label
        htmlFor={`lws-${title}`}
        className="text-sm font-medium text-slate-300"
      >
        {title}
      </label>

      <select id={`lws-${title}`} name={`lws${title}`} required {...rest}>
        {children}
      </select>
    </div>
  );
}
export default SelectInput;
