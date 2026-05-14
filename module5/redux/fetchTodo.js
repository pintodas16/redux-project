const { createStore, applyMiddleware } = require("redux");
const applyThunk = require("redux-thunk");
const fetch = require("node-fetch");

// initialState
const initialState = {
  loading: false,
  todos: [],
  error: "",
};

// create action
const fetchPostRequest = () => {
  return {
    type: "fetch/request",
  };
};
const fetchPostSucceeded = (todos) => {
  return {
    type: "fetch/succeeded",
    payload: todos,
  };
};
const fetchPostFailed = (error) => {
  return {
    type: "fetch/failed",
    payload: error,
  };
};

// create reducer
const reducer = (state = initialState, action) => {
  switch (action.type) {
    case "fetch/request":
      return {
        ...state,
        loading: true,
        error: "",
      };
    case "fetch/succeeded":
      return {
        ...state,
        todos: action.payload,
        loading: false,
      };
    case "fetch/failed":
      return {
        ...state,
        loading: false,
        todos: [],
        error: action.payload,
      };
  }
};

// create store
const store = createStore(reducer, applyMiddleware(applyThunk.default));

// subscribe
store.subscribe(() => {
  console.log(store.getState());
});

// thunk function

const fetchTodos = () => {
  return async (dispatch) => {
    dispatch(fetchPostRequest());
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos?_limit=5"
      );
      const todos = await response.json();
      dispatch(fetchPostSucceeded(todos));
    } catch (err) {
      dispatch(fetchPostFailed(err));
    }
  };
};

store.dispatch(fetchTodos());
