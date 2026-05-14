import { useGetBooksQuery } from "../../features/api/apiSlice";
import { useSelector } from "react-redux";
import Book from "./book";

function Books() {
  const { data: books, isLoading, isError } = useGetBooksQuery();
  const { featured, searchTerm } = useSelector((state) => state.filter);

  // decide what to render
  let content = null;
  if (isLoading) {
    content = <div>Book are loading .....</div>;
  }
  if (!isLoading && isError) {
    content = <div>There was an error !!</div>;
  }
  if (!isLoading && !isError && books.length === 0) {
    content = <div>No books found !</div>;
  }
  if (!isLoading && !isError && books.length > 0) {
    content = books
      .filter((book) =>
        book.name.toLowerCase().includes(searchTerm.toLowerCase().trim())
      )
      .filter((book) => {
        if (featured === "featured") {
          return book.featured === true;
        }
        return book;
      })
      .map((book) => <Book key={book.id} book={book} />);
  }
  return (
    <div className="space-y-6 md:space-y-0 md:grid grid-cols-1 lg:grid-cols-3 gap-6">
      {content}
    </div>
  );
}
export default Books;
