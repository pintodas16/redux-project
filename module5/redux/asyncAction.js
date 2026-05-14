const { createStore, applyMiddleware } = require("redux");
const reduxThunk = require("redux-thunk");
const fetch = require("node-fetch");

// initial State
const initialState = {
  loading: false,
  posts: [],
  error: "",
};

const fetchPostRequested = () => {
  return {
    type: "posts/requested",
  };
};
const fetchPostSucceeded = (posts) => {
  return {
    type: "posts/succeeded",
    payload: posts,
  };
};
const fetchPostFailed = (error) => {
  return {
    type: "posts/failed",
    payload: error,
  };
};

// reducer
const reducer = (state = initialState, action) => {
  switch (action.type) {
    case "posts/requested":
      return {
        ...state,
        loading: true,

        error: "",
      };
    case "posts/succeeded":
      return {
        ...state,
        loading: false,
        posts: action.payload,
        error: "",
      };
    case "posts/failed":
      return {
        ...state,
        error: action.payload,
        loading: false,
        posts: [],
      };
  }
};

// create Store

const store = createStore(reducer, applyMiddleware(reduxThunk.default));

// subscribe
store.subscribe(() => {
  console.log(store.getState());
});

// thunk function

const fetchPost = () => {
  return async (dispatch) => {
    dispatch(fetchPostRequested());
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts?_limit=5"
      );
      const posts = await response.json();
      dispatch(fetchPostSucceeded(posts));
    } catch (err) {
      console.log(err);
    }
  };
};

store.dispatch(fetchPost());
