// import { connect } from "react-redux";
// import { decrement, increment } from "../redux/counter/action";

import { useSelector, useDispatch } from "react-redux";
import { increment, decrement } from "../redux/DynamicCounter/action";

function DynamicHooksCounter() {
  const count = useSelector((state) => state.dynamicCounter.value);
  const dispatch = useDispatch();

  const incrementHandler = (value) => {
    dispatch(increment(value));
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
          onClick={() => incrementHandler(5)}
        >
          Increment
        </button>
        <button
          class="bg-red-400 text-white px-3 py-2 rounded shadow"
          id="decrement"
          onClick={() => {
            decrementHandler(2);
          }}
        >
          Decrement
        </button>
      </div>
    </div>
  );
}
export default DynamicHooksCounter;
