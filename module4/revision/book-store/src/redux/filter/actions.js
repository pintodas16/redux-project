import { FEATURED, ISEDIT, SEARCHTERM } from "./actionType";

export const searhTerm = (Term) => {
  return {
    type: SEARCHTERM,
    payload: Term,
  };
};
export const editBook = (data) => {
  return {
    type: ISEDIT,
    payload: data || {},
  };
};
export const feature = (term) => {
  return {
    type: FEATURED,
    payload: term,
  };
};
