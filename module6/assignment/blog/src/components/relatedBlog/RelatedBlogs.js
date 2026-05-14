import RelatedBlog from "./RelatedBlog";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchRelatedBlogsAsync } from "../../features/relatedBlogs/relatedBlogsSlice";
import Loading from "../ui/Loading";

function RelatedBlogs({ currentBlogId, tags }) {
  const { relatedBlogs, isError, isLoading, error } = useSelector(
    (state) => state.relatedBlogs
  );
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchRelatedBlogsAsync({ currentBlogId, tags }));
  }, [dispatch, currentBlogId, tags]);
  // make dicision which content to show

  let content = null;
  if (isLoading) content = <Loading />;
  if (!isLoading && isError) content = <div>{error}</div>;
  // if does not find any video
  // if (!isLoading && !isError && relatedBlogs.length === 0)
  //   content = <div>Video Not fount </div>;

  if (!isLoading && !isError && relatedBlogs.length > 0) {
    content = relatedBlogs.map(
      (blog) => (content = <RelatedBlog key={blog.id} relatedBlog={blog} />)
    );
  }

  return (
    <aside>
      <h4 className="mb-4 text-xl font-medium" id="lws-relatedPosts">
        Related Posts
      </h4>
      <div className="space-y-4 related-post-container">{content}</div>
    </aside>
  );
}
export default RelatedBlogs;
