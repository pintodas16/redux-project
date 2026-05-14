import { COLORSELECTED, STATECHANGED } from "./actionType";

export const stateChange = (status) => {
  return {
    type: STATECHANGED,
    payload: status,
  };
};
export const colorSelected = (color, id) => {
  return {
    type: COLORSELECTED,
    payload: {
      color,
      id,
    },
  };
};
