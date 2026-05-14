import { ADDED, DELETEBOOK, LOADED, UPDATEBOOK } from "./actionType";
const initialState = [];

const bookReducer = (state = initialState, action) => {
  switch (action.type) {
    case LOADED:
      return [...state, ...action.payload];
    case ADDED:
      console.log(action.payload);
      return [...state, action.payload];
    case UPDATEBOOK:
      const { id } = action.payload;
      // eslint-disable-next-line no-case-declarations
      const updatedState = [...state].map((book) => {
        if (book.id === id) {
          return { ...action.payload };
        }
        return book;
      });
      return updatedState;
    case DELETEBOOK:
      // eslint-disable-next-line no-case-declarations
      let books = state.filter((book) => book.id !== action.payload);
      return books;
    default:
      return state;
  }
};
export default bookReducer;
