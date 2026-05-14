import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { sortQuery } from "../../features/filter/filterSlice";
function Sort() {
  const dispatch = useDispatch();
  const [sortInput, setSortInput] = useState("");
  // console.log(sortInput);
  const handleChange = (e) => {
    setSortInput(e.target.value);
    // dispatch(sortTerm(e.target.value));
  };
  useEffect(() => {
    dispatch(sortQuery(sortInput));
  }, [dispatch, sortInput]);
  return (
    <select
      id="lws-sort"
      name="sort"
      autoComplete="sort"
      className="flex-1"
      onChange={handleChange}
    >
      <option value="">Default</option>
      <option value="ascending">Salary (Low to High)</option>
      <option value="descending">Salary (High to Low)</option>
    </select>
  );
}
export default Sort;
