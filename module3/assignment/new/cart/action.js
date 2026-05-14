import { ADDCART, REMOVEPRODUCT } from "./actionType";
export const addProduct = (product) => {
  return {
    type: ADDCART,
    payload: product,
  };
};
export const removeProduct = (id) => {
  console.log(id);
  return {
    type: REMOVEPRODUCT,
    payload: id,
  };
};
