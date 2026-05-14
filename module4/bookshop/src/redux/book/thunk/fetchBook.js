import { loaded } from "../action";
const fetchBook = async (dispatch) => {
  const response = await fetch("http://localhost:9000/books");
  const books = await response.json();
  dispatch(loaded(books));
  // console.log(books);
};
export default fetchBook;
