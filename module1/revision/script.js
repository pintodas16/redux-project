const incrementBtn = document.getElementById("increment");
const decrementBtn = document.getElementById("decrement");
const counterEl = document.getElementById("counter");

const initialState = {
  value: 0,
};
//actions
const increment = (value) => {
  //   console.log(value);
  return {
    type: "increment",
    payload: value,
  };
};
const decrement = (value) => {
  return {
    type: "decrement",
    payload: value,
  };
};
const counterReducer = (state = initialState, action) => {
  switch (action.type) {
    case "increment":
      return {
        ...state,
        value: state.value + action.payload,
      };
    case "decrement":
      return {
        ...state,
        value: state.value - action.payload,
      };
    default:
      return { ...state };
  }
};

const store = Redux.createStore(counterReducer);
const render = () => {
  const state = store.getState();
  console.log(state);
  counterEl.textContent = state.value;
};
render();
store.subscribe(render);

incrementBtn.addEventListener("click", () => {
  store.dispatch(increment(5));
  console.log(initialState, "initialState");
});
decrementBtn.addEventListener("click", () => {
  store.dispatch(decrement(2));
});
console.log(initialState, "initialState");
