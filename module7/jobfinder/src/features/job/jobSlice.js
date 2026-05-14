import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { addJob, deleteJob, getJobs, updateJob } from "./jobApi";

const initialState = {
  isLoading: false,
  isError: false,
  error: "",
  editJob: {},
  jobs: [],
};
export const fetchJobsAsync = createAsyncThunk("jobs/fetchJobs", async () => {
  const response = await getJobs();
  return response;
});
export const addJobAsync = createAsyncThunk(
  "job/addJob",
  async (jobDetails) => {
    // console.log(jobDetails);
    const response = await addJob(jobDetails);
    return response;
  }
);

export const updateJobAsync = createAsyncThunk(
  "job/updateJob",
  async ({ id, jobDetails }) => {
    const response = await updateJob(id, jobDetails);
    console.log(response);
    return response;
  }
);

export const deleteJobAsync = createAsyncThunk("job/deleteJob", async (id) => {
  const response = await deleteJob(id);
  return response;
});

const jobSlice = createSlice({
  name: "job",
  initialState,
  reducers: {
    editJob: (state, action) => {
      state.editJob = action.payload;
    },
  },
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
      })
      .addCase(addJobAsync.pending, (state, action) => {
        state.isLoading = true;
        state.isError = false;
      })
      .addCase(addJobAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.jobs.push(action.payload);
      })
      .addCase(addJobAsync.rejected, (state, action) => {
        state.isError = true;
        state.error = action.error.message;
        state.isLoading = false;
      })

      .addCase(updateJobAsync.pending, (state, action) => {
        state.isLoading = true;
        state.isError = false;
      })
      .addCase(updateJobAsync.fulfilled, (state, action) => {
        state.isLoading = false;

        const index = state.jobs.findIndex(
          (job) => job.id === action.payload.id
        );
        state.jobs[index] = action.payload;
      })
      .addCase(updateJobAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.error = action.error.message;
        state.jobs = [];
      })

      .addCase(deleteJobAsync.pending, (state, action) => {
        state.isLoading = true;
        state.isError = false;
      })
      .addCase(deleteJobAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.jobs = state.jobs.filter((job) => job.id !== action.meta.arg);
      })
      .addCase(deleteJobAsync.rejected, (state, action) => {
        state.isError = true;
        state.error = action.error.message;
        state.isLoading = false;
        state.jobs = [];
      });
  },
});

export default jobSlice.reducer;
export const { editJob } = jobSlice.actions;
