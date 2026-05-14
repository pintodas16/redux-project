import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { sortBlog, filterBlog } from "../../features/filter/filters";
function Sidebar() {
  const { sort, isSaved } = useSelector((state) => state.filter);
  const dispatch = useDispatch();
  const [blogSort, setBlogSort] = useState(sort);
  const [blogFilter, setBlogFilter] = useState(isSaved);
  // console.log(blogSort, filterBlog);
  const handleSort = (e) => {
    setBlogSort(e.target.value);
  };
  useEffect(() => {
    dispatch(sortBlog(blogSort));
  }, [dispatch, blogSort]);
  useEffect(() => {
    dispatch(filterBlog(blogFilter));
  }, [dispatch, blogFilter]);
  return (
    <aside>
      <div className="sidebar-items">
        <div className="sidebar-content">
          <h4>Sort</h4>
          <select
            name="sort"
            id="lws-sort"
            className="w-full max-w-[150px] border-2 rounded-md text-gray-500"
            onClick={handleSort}
          >
            <option value="">Default</option>
            <option value="newest">Newest</option>
            <option value="most_liked">Most Liked</option>
          </select>
        </div>
        <div className="sidebar-content">
          <h4>Filter</h4>
          <div className="radio-group">
            <div>
              <input
                type="radio"
                name="filter"
                id="lws-all"
                className="radio"
                value="all"
                checked={!blogFilter}
                onChange={(e) => setBlogFilter(false)}
              />
              <label for="lws-all">All</label>
            </div>
            <div>
              <input
                type="radio"
                name="filter"
                id="lws-saved"
                className="radio"
                value="saved"
                checked={blogFilter}
                onChange={(e) => setBlogFilter(true)}
              />
              <label for="lws-saved">Saved</label>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
export default Sidebar;
