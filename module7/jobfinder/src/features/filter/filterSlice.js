import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  searchTerm: "",
  sortTerm: "",
};

const filterSlice = createSlice({
  name: "filterSlice",
  initialState,
  reducers: {
    searchQuery: (state, action) => {
      state.searchTerm = action.payload;
    },
    sortQuery: (state, action) => {
      state.sortTerm = action.payload;
    },
  },
});
export default filterSlice.reducer;
export const { searchQuery, sortQuery } = filterSlice.actions;
