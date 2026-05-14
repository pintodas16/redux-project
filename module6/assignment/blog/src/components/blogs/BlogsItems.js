import BlogItem from "./BlogItem";
import Loading from "../ui/Loading";
import { fetchBlogsAsync } from "../../features/blogs/blogsSlice";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
function BlogsItems() {
  const { blogs, isError, isLoading, error } = useSelector(
    (state) => state.blogs
  );
  const { sort, isSaved } = useSelector((state) => state.filter);
  // console.log(blogs);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchBlogsAsync(sort));
  }, [dispatch, sort]);

  // decide which content to show
  let content = "";
  if (isLoading) content = <Loading />;
  if (!isLoading && isError) content = <div>{error}</div>;
  if (!isLoading && !isError && blogs?.length === 0)
    content = <div>Video not found !</div>;
  if (!isLoading && !isError && blogs?.length !== 0) {
    content = blogs
      .filter((blog) => {
        if (isSaved) {
          return blog.isSaved;
        }
        return blog;
      })
      .map((blog) => <BlogItem key={blog.id} blog={blog} />);
  }
  return (
    <main className="post-container" id="lws-postContainer">
      {content}
    </main>
  );
}
export default BlogsItems;
