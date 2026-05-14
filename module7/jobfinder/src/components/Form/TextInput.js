function TextInput({ title, ...rest }) {
  return (
    <div className="fieldContainer">
      <label htmlFor={`lws-Job${title}`}>{title}</label>
      <div className="flex border rounded-md shadow-sm border-slate-600">
        {title === "Salary" ? <span className="input-tag">BDT</span> : null}
        <input {...rest} />
      </div>
    </div>
  );
}
export default TextInput;
