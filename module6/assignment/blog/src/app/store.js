import { configureStore } from "@reduxjs/toolkit";
import blogsSlice from "../features/blogs/blogsSlice";
import blogSlice from "../features/blog/blogSlice";
import relatedBlogsSlice from "../features/relatedBlogs/relatedBlogsSlice";
import filterSlice from "../features/filter/filters";

// import editLikeSlice from "../features/editBlog/editLikeSlice";

export const store = configureStore({
  reducer: {
    blogs: blogsSlice,
    blog: blogSlice,
    relatedBlogs: relatedBlogsSlice,
    filter: filterSlice,
  },
});
