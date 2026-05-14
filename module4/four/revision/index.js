const { createStore, applyMiddleware } = require("redux");
const {
  delayActionMiddleware,
  fetchTodoMiddleware,
} = require("./delayActionMiddleware");
const initialState = {
  todos: [],
};
const { fetchTodo } = require("./fetchTodo");

const todosReducer = (state = initialState, action) => {
  switch (action.type) {
    case "todos/toAdded":
      return {
        ...state,
        todos: [...state.todos, action.payload],
      };
    case "todos/todoLoded":
      return {
        ...state,
        todos: [...state.todos, ...action.payload],
      };
    default:
      return state;
  }
};

const store = createStore(
  todosReducer,
  applyMiddleware(delayActionMiddleware, fetchTodoMiddleware)
);

store.subscribe(() => {
  console.log(store.getState());
});

store.dispatch({
  type: "todos/toAdded",
  payload: {
    title: "i am fine",
  },
});

store.dispatch(fetchTodo);
