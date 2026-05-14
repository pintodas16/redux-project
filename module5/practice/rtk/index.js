require("util").inspect.defaultOptions.depth = null;
const store = require("./app/store");
const { fetchVideo } = require("./features/video/fetchVideo");
const {
  fetchRelatedVideos,
} = require("./features/relatedVideo/fetchRelatedVideo");

store
  .dispatch(fetchVideo())
  .then(() => {
    let curr = store.getState();
    // console.log(curr.video.videos.videos.tags);
    store.dispatch(fetchRelatedVideos(curr.video.videos.videos.tags));
  })
  .catch((e) => console.log(e));
