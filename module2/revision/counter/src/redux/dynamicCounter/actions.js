import { DDECREMENT, DINCREMENT } from "./actionsType";

export const increment = (value) => {
  console.log(value);
  return {
    type: DINCREMENT,
    payload: value,
  };
};
export const decrement = (value) => {
  return {
    type: DDECREMENT,
    payload: value,
  };
};
