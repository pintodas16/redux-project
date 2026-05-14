const { createSlice, createAsyncThunk } = require("@reduxjs/toolkit");
const fetch = require("node-fetch");
const initialState = {
  loading: false,
  post: {},
  error: "",
};

const fetchVideo = createAsyncThunk("video/fetchVideo", async () => {
  const response = await fetch("http://localhost:9000/videos");
  const video = await response.json();
  //   console.log(video);
  return video;
});

const videoSlice = createSlice({
  name: "video/videoSlice",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchVideo.pending, (state, action) => {
        state.loading = true;
        state.error = "";
      })
      .addCase(fetchVideo.fulfilled, (state, action) => {
        state.loading = false;
        state.post = action.payload;
      })
      .addCase(fetchVideo.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        state.post = {};
      });
  },
});

module.exports = videoSlice.reducer;
module.exports.videoActions = videoSlice.actions;
module.exports.fetchVideo = fetchVideo;
