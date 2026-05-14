import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { searched } from "../../features/filter/filterSlilce";
import { useMatch, useNavigate } from "react-router-dom";
function SearchBar() {
  const dispatch = useDispatch();
  const { searchTerm } = useSelector((state) => state.filters);
  const [input, setInput] = useState(searchTerm);
  const match = useMatch("/");
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(searched(input));
    // if user is not home page then redirect home page
    if (!match) {
      navigate("/");
    }
  };
  return (
    <form onSubmit={handleSubmit}>
      <input
        className="outline-none border-none mr-2"
        type="search"
        name="search"
        placeholder="Search"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
    </form>
  );
}
export default SearchBar;
