import initialState from "./initialState";
import { STATECHANGED } from "./actionType";

const filterReducer = (state = initialState, action) => {
  switch (action.type) {
    case STATECHANGED:
      return { ...state, status: action.payload };
    default:
      return state;
  }
};
export default filterReducer;
