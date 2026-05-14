import { ADDCART, REMOVEPRODUCT } from "./actionType";
import initialState from "../initialState";

const cartReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADDCART:
      const { id, name, category, price, imageUrl } = action.payload;
      const isPresent = state.carts.findIndex((product) => product.id === id);
      if (isPresent === -1) {
        return {
          ...state,
          carts: [
            ...state.carts,
            {
              id,
              name,
              category,
              price,
              quantity: 1,
              imageUrl,
            },
          ],
        };
      }
      return state.carts.map((product) => {
        if (product.id === isPresent) {
          return {
            ...product,
            quantity: product.quantity + 1,
          };
        }
        return product;
      });

    case REMOVEPRODUCT:
      return state.filter((product) => product.id !== action.payload);
    default:
      return state;
  }
};
export default cartReducer;
