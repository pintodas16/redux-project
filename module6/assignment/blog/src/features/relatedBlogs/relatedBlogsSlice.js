import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import getRelatedBlogs from "./relatedBlogsApi";
const initialState = {
  isLoading: false,
  isError: false,
  error: "",
  relatedBlogs: [],
};
export const fetchRelatedBlogsAsync = createAsyncThunk(
  "relatedBlogs/fetchRelatedBlogs",
  async ({ currentBlogId, tags }) => {
    const relatedBlogs = await getRelatedBlogs({ id: currentBlogId, tags });
    return relatedBlogs;
  }
);
const relatedBlogsSlice = createSlice({
  name: "relatedBlogs",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchRelatedBlogsAsync.pending, (state, action) => {
        state.isError = false;
        state.isLoading = true;
      })
      .addCase(fetchRelatedBlogsAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.relatedBlogs = action.payload;
      })
      .addCase(fetchRelatedBlogsAsync.rejected, (state, action) => {
        state.isError = true;
        state.isLoading = false;
        state.error = action.error.message;
        state.relatedBlogs = [];
      });
  },
});
export default relatedBlogsSlice.reducer;
