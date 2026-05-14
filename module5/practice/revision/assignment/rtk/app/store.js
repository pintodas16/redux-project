const { configureStore, getDefaultMiddleware } = require("@reduxjs/toolkit");
const videoReducer = require("../features/video/videoSlice");
const relatedVideoReducer = require("../features/relatedVideo/relatedVideoSlice");
const logger = require("redux-logger");
const createLoger = logger.createLogger();
const store = configureStore({
  reducer: {
    video: videoReducer,
    relatedVideo: relatedVideoReducer,
  },
  middleware: (getMiddleware) => getMiddleware().concat(createLoger),
});
module.exports = store;
