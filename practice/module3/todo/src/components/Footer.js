import { useSelector, useDispatch } from "react-redux";
import { stateChange } from "../redux/filters/action";
const taskRemaining = (itemsLeft) => {
  switch (itemsLeft) {
    case 0:
      return "No task";
    case 1:
      return "1 task";
    default:
      return `${itemsLeft} task`;
  }
};

function Footer() {
  const todos = useSelector((state) => state.todos);
  const filters = useSelector((state) => state.filters);
  const { status } = filters;
  const dispatch = useDispatch();
  const itemsLeft = todos.filter((todo) => !todo.completed).length;
  const handleStatus = (status) => {
    dispatch(stateChange(status));
  };
  return (
    <div className="mt-4 flex justify-between text-xs text-gray-500">
      <p>{taskRemaining(itemsLeft)} left</p>
      <ul className="flex space-x-1 items-center text-xs">
        <li
          className={`cursor-pointer ${status === "all" && "font-bold"}`}
          onClick={() => handleStatus("all")}
        >
          All
        </li>
        <li>|</li>
        <li
          className={`cursor-pointer ${status === "incomplete" && "font-bold"}`}
          onClick={() => handleStatus("incomplete")}
        >
          Incomplete
        </li>
        <li>|</li>
        <li
          className={`cursor-pointer ${status === "complete" && "font-bold"}`}
          onClick={() => handleStatus("complete")}
        >
          Complete
        </li>
        <li></li>
        <li></li>
        <li className="h-3 w-3 border-2 border-green-500 md:hover:bg-green-500 rounded-full cursor-pointer bg-green-500"></li>
        <li className="h-3 w-3 border-2 border-red-500 md:hover:bg-red-500 rounded-full cursor-pointer"></li>
        <li className="h-3 w-3 border-2 border-yellow-500 md:hover:bg-yellow-500 rounded-full cursor-pointer"></li>
      </ul>
    </div>
  );
}
export default Footer;
