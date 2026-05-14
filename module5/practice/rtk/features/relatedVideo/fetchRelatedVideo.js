const { createSlice, createAsyncThunk } = require("@reduxjs/toolkit");
const fetch = require("node-fetch");

const initialState = {
  reletedVideos: {
    loading: false,
    videos: [],
    error: "",
  },
};

const fetchRelatedVideos = createAsyncThunk(
  "relatedVideos/relatedFetchVideos",
  async (tags) => {
    // console.log(tags);
    let url = "http://localhost:9000/videos";
    let tagsUrl = "";
    tags?.length > 0
      ? (tagsUrl += tags.map((tag) => `tags_like=${tag}`).join("&"))
      : (tagsUrl += "");
    url += `?${tagsUrl}`;

    try {
      const response = await fetch(url);
      const newVideo = await response.json();
      newVideo.sort((a, b) => {
        return (
          b.views.slice(0, b.views.length - 1) -
          a.views.slice(0, a.views.length - 1)
        );
      });
      //   console.log(newVideo);
      return newVideo;
    } catch (e) {
      return e;
    }
  }
);

const relatedVideoSlice = createSlice({
  name: "newFetchPost",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchRelatedVideos.pending, (state, action) => {
      state.reletedVideos.loading = true;
      state.reletedVideos.error = "";
    });
    builder.addCase(fetchRelatedVideos.fulfilled, (state, action) => {
      state.reletedVideos.loading = false;
      state.reletedVideos.videos = action.payload;
      state.reletedVideos.error = "";
    });
    builder.addCase(fetchRelatedVideos.rejected, (state, action) => {
      state.reletedVideos.error = action.error.message;
      state.reletedVideos.loading = false;
      state.reletedVideos.videos = [];
    });
  },
});

module.exports = relatedVideoSlice.reducer;
module.exports.fetchRelatedVideos = fetchRelatedVideos;
