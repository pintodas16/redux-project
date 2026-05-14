const { createSlice, createAsyncThunk } = require("@reduxjs/toolkit");
const fetch = require("node-fetch");

const initialState = {
  loading: false,
  videos: [],
  error: "",
};

// create async thunk
const fetchRelatedVideos = createAsyncThunk(
  "fetch/fetchRelatedVideos",
  async (tags) => {
    // console.log(tags);
    let url = "http://localhost:9000/videos";
    let makeString = tags.map((tag) => `tags_like=${tag}`).join("&");
    url += `?${makeString}`;
    // console.log(url);
    const response = await fetch(url);
    const videos = await response.json();
    // console.log(videos);
    return videos;
  }
);

// create slice
const relatedVideosSlice = createSlice({
  name: "relatedVideo/relatedVideoSlice",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchRelatedVideos.pending, (state, action) => {
        state.loading = true;
        state.error = "";
      })
      .addCase(fetchRelatedVideos.fulfilled, (state, action) => {
        state.loading = false;
        state.videos = action.payload;
      })
      .addCase(fetchRelatedVideos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        state.videos = [];
      });
  },
});

module.exports = relatedVideosSlice.reducer;
module.exports.relatedVideosActions = relatedVideosSlice.actions;
module.exports.fetchRelatedVideos = fetchRelatedVideos;
