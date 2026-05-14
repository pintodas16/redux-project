import { useDispatch, useSelector } from "react-redux";
import { feature } from "../../features/filter/filterSlice";
function Header() {
  const { featured } = useSelector((state) => state.filter);
  const dispatch = useDispatch();
  const handleFeatured = (value) => {
    dispatch(feature(value));
  };
  return (
    <div className="flex items-center justify-between mb-12">
      <h4 className="mt-2 text-xl font-bold">Book List</h4>

      <div className="flex items-center space-x-4">
        <button
          className={`lws-filter-btn ${featured === "" && "active-filter"}`}
          onClick={(e) => handleFeatured("")}
        >
          All
        </button>
        <button
          className={`lws-filter-btn ${
            featured === "featured" && "active-filter"
          }`}
          onClick={(e) => handleFeatured("featured")}
        >
          Featured
        </button>
      </div>
    </div>
  );
}
export default Header;
