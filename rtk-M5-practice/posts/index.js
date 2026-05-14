import store from "./app/store.js";
import { fetchPosts } from "./feature/post/post.js";

store.subscribe(() => {
  console.log(store.getState());
});

store.dispatch(fetchPosts());
