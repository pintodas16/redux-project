const store = require("../rtk/app/store");
const { fetchVideo } = require("../rtk/features/video/videoSlice");
const {
  fetchRelatedVideos,
} = require("../rtk/features/relatedVideo/relatedVideoSlice");
store.subscribe(() => {
  //   console.log(store.getState());
});

store.dispatch(fetchVideo()).then((res) => {
  const relatedTags = res.payload.tags;
  // console.log(relatedTags);
  store.dispatch(fetchRelatedVideos(relatedTags));
});
