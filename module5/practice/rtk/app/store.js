const { configureStore } = require("@reduxjs/toolkit");

const videoSlice = require("../features/video/fetchVideo");
const relatedVideosSlice = require("../features/relatedVideo/fetchRelatedVideo");

const { createLogger } = require("redux-logger");
const logger = createLogger();

const store = configureStore({
  reducer: {
    video: videoSlice,
    relatedVideos: relatedVideosSlice,
  },
  middleware: (getDefaultMiddleware) => {
    return getDefaultMiddleware().concat(logger);
  },
});
module.exports = store;
