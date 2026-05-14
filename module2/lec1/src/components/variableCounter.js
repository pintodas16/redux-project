import { connect } from "react-redux";
import { decrement, increment } from "../redux/counter/action";
import {
  increment as dynamicIncrement,
  decrement as dynamicDecrement,
} from "../redux/DynamicCounter/action";

function VariableCounter({ count, increment, decrement }) {
  return (
    <div class="p-4 h-auto flex flex-col items-center justify-center space-y-5 bg-white rounded shadow">
      <div class="text-2xl font-semibold" id="counter">
        {count}
      </div>
      <div class="flex space-x-3">
        <button
          class="bg-indigo-400 text-white px-3 py-2 rounded shadow"
          id="increment"
          onClick={increment}
        >
          Increment
        </button>
        <button
          class="bg-red-400 text-white px-3 py-2 rounded shadow"
          id="decrement"
          onClick={decrement}
        >
          Decrement
        </button>
      </div>
    </div>
  );
}
const mapStateToProps = (state, ownProps) => {
  console.log(ownProps);
  return {
    count: ownProps.dynamic ? state.dynamicCounter.value : state.counter.value,
  };
};
const mapDispatchToProps = (dispatch, ownProps) => {
  return {
    increment: ownProps.dynamic
      ? (value) => dispatch(dynamicIncrement(value))
      : (value) => dispatch(increment(value)),
    decrement: ownProps.dynamic
      ? (value) => dispatch(dynamicDecrement(value))
      : (value) => dispatch(decrement(value)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(VariableCounter);
