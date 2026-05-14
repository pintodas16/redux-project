import { searchQuery } from "../../features/filter/filterSlice";
import { useDispatch } from "react-redux";
import { useState } from "react";
function Search() {
  const dispatch = useDispatch();

  const [searchInput, setSearchInput] = useState("");
  const handleUserQuery = (e) => {
    setSearchInput(e.target.value);
    dispatch(searchQuery(e.target.value));
  };

  return (
    <div className="search-field group flex-1">
      <i className="fa-solid fa-magnifying-glass search-icon group-focus-within:text-blue-500"></i>

      <input
        type="text"
        placeholder="Search Job"
        className="search-input"
        id="lws-searchJob"
        value={searchInput}
        onChange={handleUserQuery}
      />
    </div>
  );
}
export default Search;
