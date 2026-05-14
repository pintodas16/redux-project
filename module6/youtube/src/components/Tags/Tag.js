import { useDispatch, useSelector } from "react-redux";
import { tagSelected, tagRemoved } from "../../features/filter/filterSlilce";
function Tag({ title }) {
  const dispatch = useDispatch();
  const { tags: seletedTags } = useSelector((state) => state.filters);

  const isSelected = seletedTags.includes(title) ? true : false;
  const activeStyle = isSelected
    ? "bg-blue-600 text-white px-4 py-1 rounded-full cursor-pointer"
    : "bg-blue-100 text-blue-600 px-4 py-1 rounded-full cursor-pointer";

  const handleSelected = () => {
    if (isSelected) {
      dispatch(tagRemoved(title));
    } else {
      dispatch(tagSelected(title));
    }
  };

  return (
    <div className={activeStyle} onClick={handleSelected}>
      {title}
    </div>
  );
}
export default Tag;
