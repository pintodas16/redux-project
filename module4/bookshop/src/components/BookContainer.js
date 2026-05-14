import Book from "./Book";
import { useDispatch, useSelector } from "react-redux";
import fetchBook from "../redux/book/thunk/fetchBook";
import { useEffect } from "react";

function BookContainer({ searchTerm }) {
  // console.log(searchTerm);
  const dispatch = useDispatch();
  const books = useSelector((state) => state.books);
  const filters = useSelector((state) => state.filters);
  // console.log(filters);
  useEffect(() => {
    dispatch(fetchBook);
  }, [dispatch]);
  return (
    <div className="lws-bookContainer">
      {books
        .filter((book) => {
          return book.name
            .toLowerCase()
            .includes(searchTerm.toLowerCase().trim());
        })
        .filter((book) => {
          const { featured } = filters;
          switch (featured) {
            case "featured":
              return book.featured;
            default:
              return true;
          }
        })
        .map((book) => {
          return <Book book={book} key={book.id} />;
        })}
    </div>
  );
}
export default BookContainer;
