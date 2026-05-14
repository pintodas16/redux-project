const counterEl = document.getElementById("counter");
const incrementEl = document.getElementById("increment");
const decrementEl = document.getElementById("decrement");

// const counterEl2 = document.getElementById("counter2");
const incrementEl2 = document.getElementById("increment2");
const decrementEl2 = document.getElementById("decrement2");
// action identifier
const INCREMENT = "increment";
const DECREMENT = "decrement";

// action creator
const increment = () => {
  return {
    type: INCREMENT, //mandatory
    payload: 5,
    id: 0,
  };
};
const decrement = () => {
  return {
    type: DECREMENT,
    payload: 3,
    id: 0,
  };
};

// initial state
const initialState = { value: 0 };

//  create reducer function
function counterReducer(state = initialState, action) {
  if (action.type === INCREMENT) {
    return {
      ...state,
      value: state.value + 1,
    };
  } else if (action.type === DECREMENT) {
    return {
      ...state,
      value: state.value - 1,
    };
  } else {
    return {
      ...state,
    };
  }
}

// create store
const store = Redux.createStore(counterReducer);

const render = () => {
  const currState = store.getState();
  console.log(currState.value);
  counterEl.innerText = currState.value;
};
// update UI initially
render();
store.subscribe(render);

// dispatch

incrementEl.addEventListener("click", () => {
  store.dispatch(increment());
});
decrementEl.addEventListener("click", () => {
  store.dispatch(decrement());
});
incrementEl2.addEventListener("click", () => {
  store.dispatch(increment());
});
decrementEl2.addEventListener("click", () => {
  store.dispatch(decrement());
});
