import { LOADED, ADDED, DELETED, UPDATEBOOK } from "./actionType";
import initialState from "./initialState";
const nextId = (books) => {
  let maxId = books.reduce((currentMax, book) => Math.max(currentMax, book.id));
  return maxId + 1;
};

const bookReducer = (state = initialState, action) => {
  switch (action.type) {
    case LOADED:
      return [...action.payload];
    case ADDED:
      return [
        ...state,
        {
          id: nextId(state),
          ...action.payload,
        },
      ];
    case DELETED:
      return state.filter((book) => book.id !== action.payload);
    case UPDATEBOOK:
      const { id, name, author, thumbnail, price, rating, featured } =
        action.payload;
      return state.map((book) => {
        if (book.id === id) {
          return {
            ...book,
            name: name,
            author: author,
            thumbnail: thumbnail,
            price: price,
            rating: rating,
            featured: featured,
          };
        }
        return book;
      });
    default:
      return state;
  }
};
export default bookReducer;
