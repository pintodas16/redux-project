import { useState } from "react";
import { useDispatch } from "react-redux";
import doubleTickImg from "../assests/images/double-tick.png";
import notesImg from "../assests/images/notes.png";
import plusImg from "../assests/images/plus.png";
import { added, clearCompleted, completeAllTask } from "../redux/todos/action";
function Navbar() {
  const dispatch = useDispatch();
  const [input, setInput] = useState();
  const handleInput = (e) => {
    setInput(e.target.value);
  };
  const handleFormSubmit = (e) => {
    e.preventDefault();
    dispatch(added(input));
    setInput("");
  };
  const handleCompleteAllTask = () => {
    dispatch(completeAllTask());
  };
  const handleClearComplete = () => {
    dispatch(clearCompleted());
  };
  return (
    <div>
      <form
        className="flex items-center bg-gray-100 px-4 py-4 rounded-md"
        onSubmit={handleFormSubmit}
      >
        <img src={notesImg} className="w-6 h-6" alt="Add todo" />
        <input
          type="text"
          placeholder="Type your todo"
          className="w-full text-lg px-4 py-1 border-none outline-none bg-gray-100 text-gray-500"
          value={input}
          onChange={handleInput}
        />
        <button
          type="submit"
          className={`appearance-none w-8 h-8 bg-[url('${plusImg}')] bg-no-repeat bg-contain`}
        ></button>
      </form>

      <ul className="flex justify-between my-4 text-xs text-gray-500">
        <li
          className="flex space-x-1 cursor-pointer"
          onClick={handleCompleteAllTask}
        >
          <img className="w-4 h-4" src={doubleTickImg} alt="Complete" />
          <span>Complete All Tasks</span>
        </li>
        <li className="cursor-pointer" onClick={handleClearComplete}>
          Clear completed
        </li>
      </ul>
    </div>
  );
}
export default Navbar;
