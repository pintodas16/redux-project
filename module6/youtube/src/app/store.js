import { configureStore } from "@reduxjs/toolkit";
import videosSlice from "../features/videos/videoSlice";
import tagsSlice from "../features/tags/tagsSlice";
import videoSlice from "../features/video/videoSlice";
import relatedVideosSlice from "../features/relatedVideos/relatedVideosSlice";
import filterSlilce from "../features/filter/filterSlilce";

export const store = configureStore({
  reducer: {
    videos: videosSlice,
    tags: tagsSlice,
    video: videoSlice,
    relatedVideos: relatedVideosSlice,
    filters: filterSlilce,
  },
});
