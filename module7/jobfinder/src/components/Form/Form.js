function Form({ children, ...rest }) {
  return (
    <form className="space-y-6" {...rest}>
      {children}
    </form>
  );
}
export default Form;
