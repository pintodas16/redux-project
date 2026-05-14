import {
  ADDED,
  TOGGLE,
  DELETED,
  COLORCHANGED,
  CLEARCOMPLETED,
  COMPLETEALLTASK,
} from "./actionType";

export const added = (text) => {
  return {
    type: ADDED,
    payload: text,
  };
};
export const toggle = (todoId) => {
  return {
    type: TOGGLE,
    payload: todoId,
  };
};
export const deleted = (todoId) => {
  return {
    type: DELETED,
    payload: todoId,
  };
};
export const colorChanged = (color, todoId) => {
  return {
    type: COLORCHANGED,
    payload: {
      todoId,
      color,
    },
  };
};
export const clearCompleted = () => {
  return {
    type: CLEARCOMPLETED,
  };
};
export const completeAllTask = () => {
  return {
    type: COMPLETEALLTASK,
  };
};
