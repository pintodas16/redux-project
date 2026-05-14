import initialState from "./initialState";
import {
  ADDED,
  TOGGLE,
  DELETED,
  COLORCHANGED,
  CLEARCOMPLETED,
  COMPLETEALLTASK,
} from "./actionType";

const nextId = (todos) => {
  const maxId = todos.reduce(
    (currentMaxId, todo) => Math.max(todo.id, currentMaxId),
    -1
  );
  return maxId + 1;
};
const todoReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADDED:
      return [
        ...state,
        {
          id: nextId(state),
          text: action.payload,
          completed: false,
        },
      ];
    case TOGGLE:
      return state.map((todo) => {
        if (todo.id !== action.payload) {
          return todo;
        }
        return {
          ...todo,
          completed: !todo.completed,
        };
      });
    case DELETED:
      return state.filter((todo) => todo.id !== action.payload);

    case COLORCHANGED:
      const { color, todoId } = action.payload;
      console.log(color, todoId);
      return state.map((todo) => {
        if (todo.id !== todoId) {
          console.log(todo);
          return todo;
        }
        return {
          ...todo,
          color: color,
        };
      });
    case COMPLETEALLTASK:
      return state.map((todo) => {
        return {
          ...todo,
          completed: true,
        };
      });
    case CLEARCOMPLETED:
      return state.filter((todo) => !todo.completed);
    default:
      return state;
  }
};
export default todoReducer;
