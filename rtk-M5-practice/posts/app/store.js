import pkg from "@reduxjs/toolkit";
import postSlice from "../feature/post/post.js";
const { configureStore } = pkg;

const store = configureStore({
  reducer: {
    post: postSlice,
  },
});
export default store;
