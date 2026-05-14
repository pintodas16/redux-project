const addMatchEl = document.querySelector(".lws-addMatch");
const resetBtnEl = document.querySelector(".lws-reset");

const incrementFormEl = document.querySelector(".incrementForm");
const incrementEl = document.querySelector(".lws-increment");

const decrementFormEl = document.querySelector(".decrementForm");
const decrementEl = document.querySelector(".lws-decrement");

const INCREMENT = "increment";
const DECREMENT = "decrement";
const ADDMATCH = "addMatch";
const RESET = "reset";

const increment = (value, id) => {
  return {
    action: INCREMENT,
    payload: {
      value: Number(value),
      id: id,
    },
  };
};
const decrement = (value, id) => {
  return {
    action: DECREMENT,
    payload: {
      value: Number(value),
      id: id,
    },
  };
};
const add = (id) => {
  return {
    type: ADDMATCH,
    payload: {
      id: id,
      value: 3,
    },
  };
};
const reset = () => {
  return {
    type: RESET,
  };
};

const initialState = [{ id: 0, value: 0 }];

const counterReducer = (state = initialState, action) => {
  console.log(action.type);
  switch (action.type) {
    case INCREMENT:
      console.log("hello");
      let newState = state.map((el) => {
        if (el.id === action.payload.id) {
          return {
            ...el,
            value: state.value + action.payload.value,
          };
        }
        return { ...el };
      });
      return newState;
    case DECREMENT:
      let decrementState = state.map((el) => {
        if (el.id === action.payload.id) {
          return {
            ...el,
            value: state.value - action.payload.value,
          };
        }
        return { ...el };
      });
      return decrementState;

    case ADDMATCH:
      let ans = [...state, { ...action.payload }];
      return ans;
    case RESET:
      let resetState = state.map((el) => {
        return {
          ...el,
          value: 0,
        };
      });
      return resetState;
    default:
      return state;
  }
};

// create store
const store = Redux.createStore(counterReducer);

const render = () => {
  const curr = store.getState();
  const allMatchEl = document.querySelector(".all-matches");
  const headingEl = allMatchEl.getElementsByClassName("lws-matchName");
  const resultEl = allMatchEl.getElementsByClassName("lws-singleResult");
  console.log(resultEl);
  console.log(headingEl);
  curr.map((el, index) => {
    headingEl[index].innerText = `Match ${el.id}`;
    resultEl[index].innerText = el.value;
  });
  console.log(curr);
};
render();
store.subscribe(render);

let matchID = 0;
addMatchEl.addEventListener("click", () => {
  matchID += 1;
  store.dispatch(add(matchID));
});
resetBtnEl.addEventListener("click", () => {
  store.dispatch(reset());
});

incrementFormEl.addEventListener("keypress", (e) => {
  if (e.key == "Enter") {
    e.preventDefault();
    let value = incrementEl.value;
    store.dispatch(increment(value, 0));
    incrementEl.value = "";
  }
});

decrementFormEl.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    let value = decrementEl.value;
    store.dispatch(decrement(value, 0));
    decrementEl.value = "";
  }
});

// // const INCREMENT = "increment";
// // const DECREMENT = "decrement";

// // const increment = (value) => {
// //   return {
// //     type: INCREMENT,
// //     payload: value,
// //   };
// // };
// // const decrement = (value) => {
// //   return {
// //     type: DECREMENT,
// //     payload: value,
// //   };
// // };

// // // initialState
// // const initialState = {
// //   value: 0,
// // };
// // // reducer

// // function counterReducer(state = initialState, action) {
// //   if ((action.type = INCREMENT)) {
// //     console.log(action.payload);
// //     return {
// //       ...state,
// //       value: state.value + action.payload,
// //     };
// //   } else if (action.type === DECREMENT) {
// //     console.log(action.payload);
// //     return {
// //       ...state,
// //       value: state.value - action.value,
// //     };
// //   } else {
// //     return { ...state };
// //   }
// // }

// // const incrementFormEl = document.querySelector(".incrementForm");
// // const incrementInput = document.querySelector(".lws-increment");
// // const decrementFormEl = document.querySelector(".decrementForm");
// // const decrementInput = document.querySelector(".lws-decrement");
// // const resultEl = document.querySelector(".lws-singleResult");

// // const store = Redux.createStore(counterReducer);
// // const render = () => {
// //   const currState = store.getState();
// //   //   console.log(currState.value);
// //   resultEl.innerText = currState.value;
// // };
// // // render();
// // store.subscribe(render);

// // incrementFormEl.addEventListener("keypress", (e) => {
// //   if (e.key === "Enter") {
// //     store.dispatch(increment(3));
// //     e.preventDefault();
// //     // let input = Number(incrementInput.value);
// //     // incrementInput.value = "";

// //     // console.log(input);
// //   }
// // });
// // decrementFormEl.addEventListener("keypress", (e) => {
// //   if (e.key === "Enter") {
// //     store.dispatch(decrement(2));
// //     // let input = Number(decrementInput.value);
// //     // decrementInput.value = "";
// //     e.preventDefault();
// //     // console.log(input);
// //   }
// // });

// // // console.log(initialState);

// const incrementFormEl = document.getElementsByClassName("incrementForm");

// const incrementInput = document.getElementsByClassName("lws-increment");

// const decrementFormEl = document.getElementsByClassName("decrementForm");
// const decrementInput = document.getElementsByClassName("lws-decrement");
// const incdec = document.getElementsByClassName(".inc-dec");
// const resultEl = document.querySelector(".lws-singleResult");
// const resetBtn = document.querySelector(".lws-reset");

// const matchEl = document.querySelector(".match");
// const allMatchContainer = document.querySelector(".all-matches");
// const addAnotherEl = document.querySelector(".lws-addMatch");

// const INCREMENT = "increment";
// const DECREMENT = "decrement";
// const RESET = "reset";
// let COUNTER = 1;

// // action creator
// const increment = (payload) => {
//   return {
//     type: INCREMENT, //mandatory
//     payload: payload,
//   };
// };
// const decrement = (payload) => {
//   return {
//     type: DECREMENT,
//     payload: payload,
//   };
// };
// const reset = () => {
//   return {
//     type: RESET,
//   };
// };

// const initialState = [];
// const initialObject = {
//   id: 0,
//   value: 0,
// };
// initialState.push(initialObject);

// // reducer;
// function counterReducer(state = initialState[0], action) {
//   if (action.type === INCREMENT) {
//     return {
//       ...state,
//       value: state.value + action.payload,
//     };
//   } else if (action.type === DECREMENT) {
//     return {
//       ...state,
//       value:
//         state.value - action.payload < 0 ? 0 : state.value - action.payload,
//     };
//   } else if (action.type === "reset") {
//     return {
//       ...state,
//       value: 0,
//     };
//   } else {
//     return { ...state };
//   }
// }

// // // reducer
// // function counterReducer(state = initialState, action) {
// //   if (action.type === INCREMENT) {
// //     return {
// //       ...state,
// //       value: state.value + action.payload,
// //     };
// //   } else if (action.type === DECREMENT) {
// //     return {
// //       ...state,
// //       value:
// //         state.value - action.payload < 0 ? 0 : state.value - action.payload,
// //     };
// //   } else if (action.type === "reset") {
// //     return {
// //       ...state,
// //       value: 0,
// //     };
// //   } else {
// //     return { ...state };
// //   }
// // }

// // create sotre
// const store = Redux.createStore(counterReducer);
// const render = () => {
//   const currState = store.getState();
//   resultEl.innerText = currState.value;
// };
// render();
// store.subscribe(render);

// // incrementFormEl.addEventListener("keypress", (e) => {
// //   if (e.key === "Enter") {
// //     let input = Number(incrementInput.value);
// //     store.dispatch(increment(input));
// //     e.preventDefault();
// //     incrementInput.value = "";
// //   }
// // });
// // decrementFormEl.addEventListener("keypress", (e) => {
// //   if (e.key === "Enter") {
// //     let input = Number(decrementInput.value);
// //     store.dispatch(decrement(input));
// //     e.preventDefault();
// //     decrementInput.value = "";
// //   }
// // });

// // resetBtn.addEventListener("click", () => {
// //   store.dispatch(reset());
// // });

// // add another match

// addAnotherEl.addEventListener("click", () => {
//   COUNTER += 1;
//   // console.log(COUNTER);

//   initialState.push(initialObject);
//   // console.log(initialState);
//   let x = document.createElement("div");
//   x.innerHTML = matchEl.innerHTML;
//   x.className = "match";
//   x.id = "blue";
//   allMatchContainer.appendChild(x);
//   console.log(incdec);
// });

// for (let i = 0; i < incrementFormEl.length; i++) {
//   // incrementFormEl[i].addEventListener("keypress", (e) => {
//   //   if (e.key === "Enter") {
//   //     e.preventDefault();
//   //     let inputEl = incrementFormEl[i].querySelector('input[name="increment"]');
//   //     console.log(inputEl.value);
//   //     inputEl.value = "";
//   //   }
//   // });
// }
// console.log(incdec);

// let match = document.querySelector(".match");
// let incredecre = match.querySelector(".inc-dec");
// let incinputEl = document.querySelector(".lws-increment");
// let decreinputEl = document.querySelector(".lws-decrement");

// const allMatchContainer = document.querySelector(".all-matches");
// // console.log(allMatchContainer);/
// const addAnotherEl = document.querySelector(".lws-addMatch");

// addAnotherEl.addEventListener("click", () => {
//   let element = document.createElement("div");
//   element.className = "match";
//   element.innerHTML = match.innerHTML;
//   allMatchContainer.appendChild(element);
//   let incdec = element.querySelector(".inc-dec");
//   let incform = incdec.querySelector(".incrementForm");
//   let decform = incdec.querySelector(".decrementForm");
//   let incinputEl = incform.querySelector(".lws-increment");
//   let decreinputEl = decform.querySelector(".lws-decrement");
//   incform.addEventListener("keypress", (e) => {
//     if (e.key == "Enter") {
//       e.preventDefault();
//       console.log(incinputEl.value);
//       incinputEl.value = "";
//     }
//   });
//   decform.addEventListener("keypress", (e) => {
//     if (e.key == "Enter") {
//       e.preventDefault();
//       console.log(decreinputEl.value);
//       decreinputEl.value = "";
//     }
//   });
// });
