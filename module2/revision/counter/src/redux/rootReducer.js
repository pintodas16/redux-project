import { combineReducers } from "redux";
import counterReducer from "./counter/reducer";
import dynamicCounterReducer from "./dynamicCounter/reducer";

const rootReducers = combineReducers({
  counter: counterReducer,
  dynamicCounter: dynamicCounterReducer,
});

export default rootReducers;
