import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  sort: "",
  isSaved: false,
};

const filterSlice = createSlice({
  name: "filter",
  initialState,
  reducers: {
    sortBlog: (state, action) => {
      state.sort = action.payload;
    },
    filterBlog: (state, action) => {
      state.isSaved = action.payload;
    },
  },
});
export default filterSlice.reducer;
export const { sortBlog, filterBlog } = filterSlice.actions;
