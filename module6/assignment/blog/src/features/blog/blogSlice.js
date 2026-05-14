import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import getBlog from "./blogApi";
import { editBlogStatus } from "./blogApi";

import { editBlogLikes } from "./blogApi";

const initialState = {
  isLoading: false,
  isError: false,
  error: "",
  blog: {},
};

export const fetchBlogAsync = createAsyncThunk("blog/fetchBlog", async (id) => {
  //   console.log(id);
  const blog = await getBlog(id);
  return blog;
});
//thunk for update like
export const editBlogLikesAsync = createAsyncThunk(
  "blog/editBlog",
  async ({ id, countLike }) => {
    const editLike = await editBlogLikes(id, countLike);
    // console.log(editLike.likes);
    return editLike.likes;
  }
);
// thunk for update isSaved
export const editBlogSaved = createAsyncThunk(
  "blog/editBlogSaved",
  async ({ id, status }) => {
    // console.log(id, status);
    const editSaved = await editBlogStatus(id, status);
    return editSaved.isSaved;
  }
);

const blogSlice = createSlice({
  name: "blog",
  initialState,

  extraReducers: (builder) => {
    builder
      .addCase(fetchBlogAsync.pending, (state, action) => {
        state.isError = false;
        state.isLoading = true;
      })
      .addCase(fetchBlogAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.blog = action.payload;
      })
      .addCase(fetchBlogAsync.rejected, (state, action) => {
        state.isError = true;
        state.error = action.error.message;
        state.isLoading = false;
        state.blog = {};
      })

      .addCase(editBlogLikesAsync.fulfilled, (state, action) => {
        state.blog.likes = action.payload;
      })
      .addCase(editBlogSaved.fulfilled, (state, action) => {
        state.blog.isSaved = action.payload;
      });
  },
});
export default blogSlice.reducer;
