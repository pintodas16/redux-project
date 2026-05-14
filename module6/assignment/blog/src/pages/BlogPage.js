import BlogDetails from "../components/detailBlog/Blog";
import RelatedBlogs from "../components/relatedBlog/RelatedBlogs";
import { Link, useParams } from "react-router-dom";
import { useEffect } from "react";
import { fetchBlogAsync } from "../features/blog/blogSlice";
import { useDispatch, useSelector } from "react-redux";
function BlogPage() {
  const dispatch = useDispatch();
  // const blogState = useSelector((state) => state.blog.blogSlice);
  // console.log(blogState);
  const { blog, isError, isLoading, error } = useSelector(
    (state) => state.blog
  );
  const { blogId } = useParams(); // to get the parameter
  useEffect(() => {
    dispatch(fetchBlogAsync(blogId));
  }, [dispatch, blogId]);

  const { tags, id } = blog;

  // decide which content to show
  let content = null;
  if (isLoading) content = <div>something is Loding....</div>;
  if (!isLoading && isError) content = <div>{error}</div>;
  if (!isLoading && !isError && !blog?.id)
    content = <div>Blog not fount !</div>;
  if (!isLoading && !isError && blog?.id) {
    content = (
      <>
        <BlogDetails blog={blog} />
        <RelatedBlogs currentBlogId={id} tags={tags} />
      </>
    );
  }

  return (
    <>
      <div className="container mt-8">
        <Link
          to="/"
          className="inline-block text-gray-600 home-btn"
          id="lws-goHome"
        >
          <i class="mr-2 fa-solid fa-house"></i>Go Home
        </Link>
      </div>
      <section class="post-page-container">{content}</section>
    </>
  );
}
export default BlogPage;
