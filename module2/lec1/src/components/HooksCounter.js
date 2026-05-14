// import { connect } from "react-redux";
// import { decrement, increment } from "../redux/counter/action";

import { useSelector, useDispatch } from "react-redux";
import { decrement, increment } from "../redux/counter/action";

function HooksCounter({}) {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  const incrementHandler = () => {
    dispatch(increment());
  };
  const decrementHandler = (value) => {
    dispatch(decrement(value));
  };
  return (
    <div class="p-4 h-auto flex flex-col items-center justify-center space-y-5 bg-white rounded shadow">
      <div class="text-2xl font-semibold" id="counter">
        {count}
      </div>
      <div class="flex space-x-3">
        <button
          class="bg-indigo-400 text-white px-3 py-2 rounded shadow"
          id="increment"
          onClick={incrementHandler}
        >
          Increment
        </button>
        <button
          class="bg-red-400 text-white px-3 py-2 rounded shadow"
          id="decrement"
          onClick={decrementHandler}
        >
          Decrement
        </button>
      </div>
    </div>
  );
}
export default HooksCounter;
