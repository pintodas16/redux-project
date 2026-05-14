import { DELETEBOOK } from "../actionType";

export const deleteBook = (id) => {
  return async (dispatch) => {
    const response = await fetch(`http://localhost:9000/books/${id}`, {
      method: "DELETE",
    });
    dispatch({
      type: DELETEBOOK,
      payload: id,
    });
  };
};
