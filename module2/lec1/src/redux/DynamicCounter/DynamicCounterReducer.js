import { DYDECREMENT, DYINCREMENT } from "./actionType";

const initialState = {
  value: 0,
};
const DynamicCounterReducer = (state = initialState, action) => {
  switch (action.type) {
    case DYINCREMENT:
      return {
        ...state,
        value: state.value + action.payload,
      };

    case DYDECREMENT:
      return {
        ...state,
        value: state.value - action.payload,
      };

    default:
      return state;
  }
};

export default DynamicCounterReducer;
