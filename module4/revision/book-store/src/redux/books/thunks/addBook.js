import { ADDED } from "../actionType";

export const addBook = (book) => {
  console.log(book);
  return async (dispatch) => {
    const response = await fetch("http://localhost:9000/books", {
      method: "POST",
      body: JSON.stringify(book),
      headers: {
        "Content-type": "application/json; charset=UTF-8",
      },
    });
    const responseBook = await response.json();
    console.log(responseBook);
    dispatch({
      type: ADDED,
      payload: responseBook,
    });
  };
};
