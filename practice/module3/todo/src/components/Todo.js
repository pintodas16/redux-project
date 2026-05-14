import cancelImg from "../assests/images/cancel.png";
import { useDispatch } from "react-redux";
import { toggle, colorChanged, deleted } from "../redux/todos/action";
function Todo({ todos }) {
  const dispatch = useDispatch();
  const { id, text, completed, color } = todos;
  const handleColorChange = (color, todoId) => {
    dispatch(colorChanged(color, todoId));
  };
  const handleToggle = (todoId) => {
    dispatch(toggle(todoId));
  };
  const handleDelete = (id) => {
    dispatch(deleted(id));
  };
  return (
    <div className="flex justify-start items-center p-2 hover:bg-gray-100 hover:transition-all space-x-4 border-b border-gray-400/20 last:border-0">
      <div className="rounded-full bg-white border-2 border-gray-400 w-5 h-5 flex flex-shrink-0 justify-center items-center mr-2 border-green-500 focus-within:border-green-500">
        <input
          type="checkbox"
          checked={completed}
          className="opacity-0 absolute rounded-full"
          onChange={() => handleToggle(id)}
        />
        <svg
          className={` ${
            !completed && "hidden"
          } fill-current w-3 h-3 text-green-500 pointer-events-none`}
          viewBox="0 0 20 20"
        >
          <path d="M0 11l2-2 5 5L18 3l2 2L7 18z" />
        </svg>
      </div>

      <div className=" select-none flex-1"> {text}</div>

      <div
        className={`flex-shrink-0 h-4 w-4 rounded-full border-2 ml-auto cursor-pointer border-green-500 hover:bg-green-500 ${
          color === "green" && "bg-green-500"
        }`}
        onClick={() => handleColorChange("green", id)}
      ></div>

      <div
        className={`flex-shrink-0 h-4 w-4 rounded-full border-2 ml-auto cursor-pointer border-yellow-500 hover:bg-yellow-500 ${
          color === "red" && "bg-red-500"
        }`}
        onClick={() => handleColorChange("red", id)}
      ></div>

      <div
        className={`flex-shrink-0 h-4 w-4 rounded-full border-2 ml-auto cursor-pointer border-red-500 hover:bg-red-500 ${
          color === "yellow" && "bg-yellow-500"
        }`}
        onClick={() => handleColorChange("yellow", id)}
      ></div>

      <img
        src={cancelImg}
        className="flex-shrink-0 w-4 h-4 ml-2 cursor-pointer"
        alt="Cancel"
        onClick={() => handleDelete(id)}
      />
    </div>
  );
}
export default Todo;
