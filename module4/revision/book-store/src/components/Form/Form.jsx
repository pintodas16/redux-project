function Form({ children, onSubmit }) {
  return (
    <form onSubmit={onSubmit} className="book-form">
      {children}
    </form>
  );
}
export default Form;
