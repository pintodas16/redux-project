const fetch = require("node-fetch");
const { createStore, applyMiddleware } = require("redux");
const reduxThunk = require("redux-thunk");

const initialState = {
  loading: false,
  posts: [],
  error: "",
};

// create actions
const fetchPostsRequested = () => {
  return {
    type: "post/requested",
  };
};
const fetchPostSucceeded = (posts) => {
  return {
    type: "post/succedded",
    payload: posts,
  };
};

const fetchPostFailed = (err) => {
  return {
    type: "post/failed",
    payload: err,
  };
};

// create reducer =
const fetchReducer = (state = initialState, action) => {
  switch (action.type) {
    case "post/requested":
      return {
        ...state,
        loading: true,
        error: "",
      };
    case "post/succedded":
      return {
        ...state,
        loading: false,
        posts: action.payload,
      };
    case "post/failed":
      return {
        ...state,
        loading: false,
        error: action.payload,
        posts: [],
      };
    default:
      return state;
  }
};

// create thunk function
const fetchPost = () => {
  return async (dispatch) => {
    dispatch(fetchPostsRequested());
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicodes.com/posts?_limit=3"
      );
      const posts = await response.json();
      dispatch(fetchPostSucceeded(posts));
    } catch (err) {
      //   console.log(err.message);
      dispatch(fetchPostFailed(err.message));
    }
  };
};

// create store
const store = createStore(fetchReducer, applyMiddleware(reduxThunk.default));

store.subscribe(() => {
  console.log(store.getState());
});

// dispatch actions
store.dispatch(fetchPost());
