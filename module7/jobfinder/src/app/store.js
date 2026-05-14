import { configureStore } from "@reduxjs/toolkit";
import jobSlice from "../features/job/jobSlice";
import filterSlice from "../features/filter/filterSlice";
export const store = configureStore({
  reducer: {
    job: jobSlice,
    filters: filterSlice,
  },
});
