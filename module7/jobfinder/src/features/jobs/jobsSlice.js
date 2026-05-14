import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getJobs } from "./jobsApi";

const initialState = {
  isLoading: false,
  isError: false,
  error: "",
  jobs: [],
};
export const fetchJobsAsync = createAsyncThunk("jobs/fetchJobs", async () => {
  const response = await getJobs();
  return response;
});
const jobsSlice = createSlice({
  name: "jobs",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchJobsAsync.pending, (state, action) => {
        state.isLoading = true;
        state.isError = false;
      })
      .addCase(fetchJobsAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.jobs = action.payload;
      })
      .addCase(fetchJobsAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.error = action.error.message;
        state.jobs = [];
      });
  },
});

export default jobsSlice.reducer;
