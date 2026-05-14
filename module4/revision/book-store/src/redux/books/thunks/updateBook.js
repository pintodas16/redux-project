import { UPDATEBOOK } from "../actionType";

export const updateBook = (book) => {
  const id = book.id;
  console.log(book);
  return async (dispatch) => {
    const response = await fetch(`http://localhost:9000/books/${id}`, {
      method: "PUT",
      body: JSON.stringify(book),
      headers: {
        "Content-type": "application/json",
      },
    });
    const updatedBook = await response.json();
    dispatch({
      type: UPDATEBOOK,
      payload: updatedBook,
    });
  };
};
