import { useDispatch, useSelector } from "react-redux";
import { feature } from "../../redux/filter/actions";
function BookHeader() {
  const dispatch = useDispatch();
  const { featureTerm } = useSelector((state) => state.filter);
  const handleFeatureClick = (term) => {
    console.log(term);
    dispatch(feature(term));
  };
  return (
    <div className="flex items-center justify-between mb-12">
      <h4 className="mt-2 text-xl font-bold">Book List</h4>

      <div className="flex items-center space-x-4">
        <button
          onClick={() => handleFeatureClick("all")}
          className={`filter-btn ${
            featureTerm === "all" ? "active-filter" : ""
          }`}
          id="lws-filterAll"
        >
          All
        </button>
        <button
          onClick={() => handleFeatureClick("featured")}
          className={`filter-btn ${
            featureTerm === "featured" ? "active-filter" : ""
          }`}
          id="lws-filterFeatured"
        >
          Featured
        </button>
      </div>
    </div>
  );
}

export default BookHeader;
