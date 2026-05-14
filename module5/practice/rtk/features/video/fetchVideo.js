const { createSlice, createAsyncThunk } = require("@reduxjs/toolkit");
const fetch = require("node-fetch");

const initialState = {
  videos: {
    loading: false,
    videos: [],
    error: "",
  },
};

const fetchVideo = createAsyncThunk("fetch/fetchVideos", async () => {
  try {
    const response = await fetch("http://localhost:9000/videos");
    const posts = await response.json();
    return posts;
  } catch (e) {
    return e;
  }
});

const videoSlice = createSlice({
  name: "video",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchVideo.pending, (state, action) => {
      (state.videos.loading = true), (state.videos.error = "");
    });
    builder.addCase(fetchVideo.fulfilled, (state, action) => {
      (state.videos.loading = false), (state.videos.videos = action.payload);
      state.videos.error = "";
    });
    builder.addCase(fetchVideo.rejected, (state, action) => {
      (state.videos.loading = false),
        (state.videos.videos = []),
        (state.videos.error = action.error.message);
    });
  },
});

module.exports = videoSlice.reducer;
module.exports.fetchVideo = fetchVideo;
