import { ADDED, DELETEBOOK, LOADED, UPDATEBOOK } from "./actionType";

export const loaded = (books) => {
  return {
    type: LOADED,
    payload: books,
  };
};
export const addBook = (book) => {
  return {
    type: ADDED,
    payload: book,
  };
};

export const updateBook = (id, book) => {
  return {
    type: UPDATEBOOK,
    payload: {
      id,
      book,
    },
  };
};

export const deleteBook = (id) => {
  return {
    type: DELETEBOOK,
    payload: id,
  };
};
