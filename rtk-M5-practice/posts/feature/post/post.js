import pkg from "@reduxjs/toolkit";
import fetch from "node-fetch";
const { createAsyncThunk, createSlice } = pkg;

const initialState = {
  isLoading: false,
  error: "",
  posts: [],
};

const fetchPosts = createAsyncThunk("post/fetchPosts", async () => {
  const fetchPosts = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=5"
  );
  const posts = await fetchPosts.json();
  console.log(posts);
  return posts;
});

const postSlice = createSlice({
  name: "posts",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state, action) => {
        state.isLoading = true;
        state.error = "";
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.error = "";
        state.posts = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.error = action.payload;
        state.isLoading = false;
        state.posts = [];
      });
  },
});

export default postSlice.reducer;
export { fetchPosts };
