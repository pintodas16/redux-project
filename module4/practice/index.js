const { fetchTodos } = require("./fetchTodo");
const { createStore, applyMiddleware } = require("redux");
const { fetchMiddleware } = require("./middlewares");
const thunk = require("redux-thunk");

// initial state

const initialState = {
  todos: [],
};

const todosReducer = (state = initialState, action) => {
  switch (action.type) {
    case "todos/todoAdded":
      return {
        ...state,
        todos: [
          ...state.todos,
          {
            title: action.payload,
          },
        ],
      };
    case "todos/todoLoaded":
      return {
        ...state,
        todos: [...state.todos, ...action.payload],
      };
    default:
      return state;
  }
};

const store = createStore(todosReducer, applyMiddleware(thunk.default));

store.subscribe(() => {
  console.log(store.getState());
});

store.dispatch({
  type: "todos/todoAdded",
  payload: "Learn with lws",
});
store.dispatch(fetchTodos);
