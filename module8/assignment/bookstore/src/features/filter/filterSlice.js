import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  featured: "",
  searchTerm: "",
  book: {},
};

const filterSlice = createSlice({
  name: "filterSlice",
  initialState,
  reducers: {
    feature: (state, action) => {
      state.featured = action.payload;
    },
    search: (state, action) => {
      state.searchTerm = action.payload;
    },
    editBook: (state, action) => {
      state.book = action.payload;
    },
  },
});
export default filterSlice.reducer;
export const { feature, search, editBook } = filterSlice.actions;
