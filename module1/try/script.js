const counterEl = document.getElementById("counter");
const incrementEl = document.getElementById("increment");
const decrementEl = document.getElementById("decrement");
const anotherBtnEl = document.getElementById("another-counter");
// action identifier
const INCREMENT = "increment";
const DECREMENT = "decrement";
const CLASSNAME =
  "p-4 h-auto flex flex-col items-center justify-center space-y-5 bg-white rounded shadow";
let idCounter = 0;

const inState = {
  value: 0,
};

// action creator
const increment = (id, payload) => {
  return {
    type: INCREMENT, //mandatory
    payload: payload,
    id: id,
  };
};
const decrement = (id, payload) => {
  return {
    type: DECREMENT,
    payload: payload,
    id: id,
  };
};

// initial state
const initialState = [];

for (let i = 0; i < 100; i++) {
  initialState.push({ id: i, value: 0 });
}

const add = (state, id) => {
  // console.log(state);
  let newState = state.map((el) => {
    if (id === el.id) {
      return {
        ...el,
        value: el.value + 1,
      };
    }
    return { ...el };
  });
  let ans = newState.find((item) => item.id === id);
  console.log(ans, "   add");
  return newState;
};
const sub = (state, id) => {
  let newState = state.map((el) => {
    if (el.id === id) {
      return {
        ...el,
        value: el.value - 1,
      };
    }
    return { ...el };
  });
  // console.log(newState);
  let ans = newState.find((item) => item.id === id);
  console.log(ans, "  sub");
  return newState;
};

//  create reducer function
function counterReducer(state = initialState, action) {
  // console.log(state);
  if (action.type === INCREMENT) {
    // let ans = state.filter((item) => item.id === action.id);
    // console.log(ans);
    // return {
    //   ...ans,
    //   value: ans.value + 1,
    // };
    let newState = add(state, action.id);
    return newState;
  } else if (action.type === DECREMENT) {
    let newState = sub(state, action.id);
    return newState;
  }
}

// create store
const store = Redux.createStore(counterReducer);

const render = () => {
  const currState = store.getState();
  // console.log(currState);
  counterEl.innerText = 3;
};
render();
store.subscribe(render);

// dispatch

incrementEl.addEventListener("click", () => {
  store.dispatch(increment(0, 2));
});
decrementEl.addEventListener("click", () => {
  store.dispatch(decrement(0, 1));
});

anotherBtnEl.addEventListener("click", () => {
  idCounter += 1;

  let parentcontainerEl = document.querySelector("#container");
  let counterEl = document.querySelector("#counter-container");

  //   create a div
  let divEl = document.createElement("div");
  divEl.className = CLASSNAME;

  divEl.innerHTML = counterEl.innerHTML;
  parentcontainerEl.appendChild(divEl);

  let counterField = divEl.querySelector("#counter");
  // counterField.textContent = 5;
  let incrementBtnEl = divEl.querySelector("#increment");
  let decrementBtnEl = divEl.querySelector("#decrement");
  incrementBtnEl.addEventListener("click", () => {
    store.dispatch(increment(idCounter, 5));
  });
  decrementBtnEl.addEventListener("click", () => {
    store.dispatch(decrement(idCounter, 5));
  });
});

// if (action.type === INCREMENT) {
//   return {
//     ...state,
//     value: state.value + action.payload,
//   };
// } else if (action.type === DECREMENT) {
//   return {
//     ...state,
//     value:
//       state.value - action.payload < 0 ? 0 : state.value - action.payload,
//   };
// } else {
//   return { ...state };
// }

// state.map((el) => {
//   if (el.id === action.id && action.type === INCREMENT) {
//     // el.value = el.value + action.payload;
//     return {
//       ...el,
//       value: el.value + action.payload,
//     };
//   } else if (el.id === action.id && action.type === DECREMENT) {
//     // el.value = el.value - action.payload <= 0 ? 0 : el.value - action.payload;
//     return {
//       ...el,
//       value: el.value - action.payload,
//     };
//   } else {
//     return { ...el };
//   }
// });

// if (action.type === INCREMENT) {
//   let newState = state.map((el) => {
//     if (el.id === action.id) {
//       return {
//         ...el,
//         value: el.value + 1,
//       };
//     }
//     return { ...el };
//   });
//   return newState;
// } else if (action.type === DECREMENT) {
//   let newState = state.map((el) => {
//     if (el.id === action.id) {
//       console.log("hello");
//       let state = {
//         ...el,
//         value: el.value - 1,
//       };
//       return state;
//     }
//     return { ...el };
//   });

//   // console.log(newState);
//   return newState;
// }

// const CLASSNAME =
//   "p-4 h-auto flex flex-col items-center justify-center space-y-5 bg-white rounded shadow";
// const anotherBtnEl = document.querySelector("#another-counter");

// const incrementBtnEl = document.querySelector("#increment");
// const decrementBtnEl = document.querySelector("#decrement");
// const resultEl = document.querySelector("#counter");

// const INCREMENT = "increment";
// const DECREMENT = "decrement";
// const RESET = "reset";

// // REDUX CODE
// let idCounter = 0;
// const initialState = [
//   {
//     id: 0,
//     count: 0,
//   },
//   {
//     id: 1,
//     count: 0,
//   },
// ];
// const initial = (id) => {
//   initialState.push({ id, count: 0 });
// };

// // creator =

// // reducer function
// const counterReducer = function (state = initialState, action) {
//   state.map((el) => {
//     if (action.type === INCREMENT) {
//       if (action.id == el.id) {
//         let state = {
//           ...el,
//           count: el.count + 1,
//         };
//         console.log(state);
//         return state;
//       }
//     } else {
//       return {
//         ...el,
//       };
//     }
//   });
//   //   if (action.type === INCREMENT) {
//   //     state.map((el) => {
//   //       console.log(el);
//   //     });
//   //     // console.log(action.payload);
//   //     // state.map((el) => {
//   //     //   if (el.id === action.id) {
//   //     //     return {
//   //     //       ...el,
//   //     //       count: el.count + 1,
//   //     //     };
//   //     //   }
//   //     // });
//   //   } else if (action.type === DECREMENT) {
//   //     console.log(action.payload);
//   //     state.map((el) => {
//   //       if (el.id === action.id) {
//   //         return {
//   //           ...el,
//   //           count: el.count - 1,
//   //         };
//   //       }
//   //     });
//   //   } else {
//   //     return { ...state };
//   //   }
// };

// // create Store

// const store = Redux.createStore(counterReducer);

// const render = () => {
//   const currState = store.getState();
//   //   console.log(currState);
//   //   resultEl.innerText = currState[0].count;
// };
// render();
// store.subscribe(render);

// incrementBtnEl.addEventListener("click", () => {
//   store.dispatch({
//     type: "increment",
//     id: 1,
//     payload: 2,
//   });
// });
// decrementBtnEl.addEventListener("click", () => {
//   store.dispatch({
//     type: "decrement",
//     id: 1,
//     payload: 5,
//   });
// });

// // anotherBtnEl.addEventListener("click", () => {
// //   idCounter += 1;
// //   initial(idCounter);
// //   console.log(initialState);
// //   let parentcontainerEl = document.querySelector("#container");
// //   let counterEl = document.querySelector("#counter-container");

// //   //   create a div
// //   let divEl = document.createElement("div");
// //   divEl.className = CLASSNAME;

// //   divEl.innerHTML = counterEl.innerHTML;
// //   parentcontainerEl.appendChild(divEl);
// // });
