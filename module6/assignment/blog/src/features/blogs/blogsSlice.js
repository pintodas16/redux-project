import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import getBlogs from "./blogsApi";

const initialState = {
  isLoading: false,
  isError: false,
  blogs: [],
  error: "",
};

export const fetchBlogsAsync = createAsyncThunk(
  "blogs/fetchBlogs",
  async (sort) => {
    const blogs = await getBlogs(sort);
    // console.log(blogs);
    return blogs;
  }
);

const blogsSlice = createSlice({
  name: "blogs",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchBlogsAsync.pending, (state, action) => {
        state.isError = false;
        state.isLoading = true;
      })
      .addCase(fetchBlogsAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.blogs = action.payload;
      })
      .addCase(fetchBlogsAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.blogs = [];
        state.isError = true;
        state.error = action.error.message;
      });
  },
});

export default blogsSlice.reducer;
