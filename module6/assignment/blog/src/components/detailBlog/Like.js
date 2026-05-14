import { editBlogLikesAsync } from "../../features/blog/blogSlice";
import { useDispatch, useSelector } from "react-redux";
// import { useEffect, useState } from "react";

function Like({ blogId }) {
  const dispatch = useDispatch();
  const { likes } = useSelector((state) => state.blog.blog);
  // const [countLike, setCountLike] = useState(likes);
  const handleLikeCount = () => {
    // setCountLike((prev) => prev + 1);
    dispatch(editBlogLikesAsync({ id: blogId, countLike: likes }));
  };
  // useEffect(() => {
  //   dispatch(editBlogLikesAsync({ id: blogId, countLike }));
  // }, [dispatch, countLike, blogId]);

  return (
    <button className="like-btn" id="lws-singleLinks" onClick={handleLikeCount}>
      <i className="fa-regular fa-thumbs-up">{likes}</i>
    </button>
  );
}
export default Like;
