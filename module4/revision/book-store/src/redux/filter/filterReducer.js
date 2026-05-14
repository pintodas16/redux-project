import { FEATURED, ISEDIT, SEARCHTERM } from "./actionType";

const initialState = {
  isEdit: false,
  searchTerm: "",
  featureTerm: "all",
};

const filterReducer = (state = initialState, action) => {
  switch (action.type) {
    case FEATURED:
      return {
        ...state,
        featureTerm: action.payload,
      };
    case SEARCHTERM:
      return {
        ...state,
        searchTerm: action.payload,
      };
    case ISEDIT:
      return {
        ...state,
        isEdit: !state.isEdit,
        data: action.payload,
      };

    default:
      return state;
  }
};

export default filterReducer;
