import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchBook } from "../../redux/books/thunks/fetchBook.js";
import Book from "./Book.jsx";
function BookList() {
  const data = useSelector((state) => state.books);
  const { featureTerm, searchTerm } = useSelector((state) => state.filter);

  console.log(searchTerm);

  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchBook);
  }, [dispatch]);

  let renderData;
  renderData = data.filter((book) => {
    if (featureTerm === "all") {
      return book;
    } else if (featureTerm === "featured") {
      return book.featured;
    }
    return book;
  });
  renderData = renderData.filter((book) => {
    return book.name.toLowerCase().includes(searchTerm.toLowerCase().trim());
  });
  console.log(renderData.length);

  return (
    <div className="lws-bookContainer">
      {renderData.map((book) => (
        <Book key={book.id} book={book} />
      ))}
    </div>
  );
}

export default BookList;
