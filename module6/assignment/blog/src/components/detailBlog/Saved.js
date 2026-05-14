import { useDispatch, useSelector } from "react-redux";
import { editBlogSaved } from "../../features/blog/blogSlice";

function Saved({ id }) {
  const { isSaved } = useSelector((state) => state.blog.blog);

  const dispatch = useDispatch();
  const handleIsSaved = () => {
    dispatch(editBlogSaved({ id, status: isSaved }));
  };

  return (
    <button
      className={`${isSaved && "active"} save-btn`}
      id="lws-singleSavedBtn"
      onClick={handleIsSaved}
    >
      <i className="fa-regular fa-bookmark"></i> {isSaved ? "Saved" : "Save"}
    </button>
  );
}
export default Saved;
