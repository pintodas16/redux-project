const incrementFormEl = document.querySelector(".incrementForm");
const incrementInput = document.querySelector(".lws-increment");
const decrementFormEl = document.querySelector(".decrementForm");
const decrementInput = document.querySelector(".lws-decrement");
const resultEl = document.querySelector(".lws-singleResult");

const INCREMENT = "increment";
const DECREMENT = "decrement";

const increment = (value) => {
  return {
    type: INCREMENT,
    payload: value,
  };
};
const decrement = (value) => {
  return {
    type: DECREMENT,
    payload: value,
  };
};

// initialState
const initialState = {
  value: 0,
};
// reducer

function counterReducer(state = initialState, action) {
  if ((action.type = INCREMENT)) {
    console.log(action.payload);
    return {
      ...state,
      value: state.value + action.payload,
    };
  } else if (action.type === DECREMENT) {
    console.log(action.payload);
    return {
      ...state,
      value: state.value - action.payload,
    };
  } else {
    return { ...state };
  }
}

const store = Redux.createStore(counterReducer);
const render = () => {
  const currState = store.getState();
  //   console.log(currState.value);
  resultEl.innerText = currState.value;
};
// render();
store.subscribe(render);

incrementFormEl.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    store.dispatch(increment(3));
    e.preventDefault();
    // let input = Number(incrementInput.value);
    // incrementInput.value = "";

    // console.log(input);
  }
});
decrementFormEl.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    store.dispatch(decrement(2));
    // let input = Number(decrementInput.value);
    // decrementInput.value = "";
    e.preventDefault();
    // console.log(input);
  }
});

// console.log(initialState);
