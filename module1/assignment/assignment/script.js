// added extra feature  delete functionality

// new code

const allMatchEl = document.querySelector(".all-matches");
const addElementBtnEl = document.querySelector(".lws-addMatch");
const resetBtnEl = document.querySelector(".lws-reset");

const INCRIMENT = "increment";
const DECREMENT = "decrement";
const RESET = "reset";
const ADDANOTHER = "add-another";
const DELETE = "delete";

const initialState = [{ id: 0, value: 0 }];

const increment = (value, id) => {
  return {
    type: INCRIMENT,
    payload: {
      value: Number(value),
      id: id,
    },
  };
};
const decrement = (value, id) => {
  return {
    type: DECREMENT,
    payload: {
      value: Number(value),
      id: id,
    },
  };
};

const reset = () => {
  return {
    type: RESET,
  };
};

const addAnother = (id) => {
  return {
    type: ADDANOTHER,
    payload: id,
  };
};
// const deleteM = (id) => {
//   return {
//     type: DELETE,
//     payload: id,
//   };
// };

// reducer function

const counterReducer = function (state = initialState, action) {
  switch (action.type) {
    case INCRIMENT:
      let incrementedState = state.map((el) => {
        if (el.id === action.payload.id) {
          return {
            ...el,
            value: el.value + action.payload.value,
          };
        }
        return { ...el };
      });
      return incrementedState;

    case DECREMENT:
      let decrementedState = state.map((el) => {
        if (el.id === action.payload.id) {
          return {
            ...el,
            value:
              el.value - action.payload.value <= 0
                ? 0
                : el.value - action.payload.value,
          };
        }
        return { ...el };
      });
      return decrementedState;
    case RESET:
      let resetedState = state.map((el) => {
        return {
          ...el,
          value: 0,
        };
      });
      return resetedState;
    case ADDANOTHER:
      return [...state, { id: action.payload, value: 0 }];
    // case DELETE:
    //   let deletedState = state.filter((el) => {
    //     return el.id != action.payload;
    //   });
    //   return deletedState;
    default:
      return state;
  }
};

// create store

const incrementValue = (e, id) => {
  e.preventDefault();
  let element = e.target.children;
  let value = element[1].value;
  // console.log(value, id);
  // element[1].value = "";
  store.dispatch(increment(value, id));
};
const decrementValue = (e, id) => {
  e.preventDefault();
  let element = e.target.children;
  let value = element[1].value;
  // console.log(value, id);
  // element[1].value = "";
  store.dispatch(decrement(value, id));
};

// const deleteMatch = (id) => {
//   console.log("click");
//   store.dispatch(deleteM(id));
// };
const store = Redux.createStore(counterReducer);
const render = () => {
  const curr = store.getState();
  // console.log(curr);
  allMatchEl.innerHTML = "";
  curr.map((el) => {
    let matchEl = ` <div class="match">
    <div class="wrapper">
        <button class="lws-delete" >
            <img src="./image/delete.svg" alt="" />
        </button>
        <h3 class="lws-matchName">Match ${el.id + 1}</h3>
    </div>
    <div class="inc-dec">
        <form class="incrementForm" onSubmit="incrementValue(event,${el.id})">
            <h4>Increment</h4>
            <input type="number" name="increment" class="lws-increment" 
            } />
        </form>
        <form class="decrementForm" onSubmit="decrementValue(event,${el.id})">
            <h4>Decrement</h4>
            <input type="number" name="decrement" class="lws-decrement" />
        </form>
    </div>
    <div class="numbers">
        <h2 class="lws-singleResult">${el.value}</h2>
    </div>
</div>
</div>`;
    allMatchEl.innerHTML += matchEl;
  });
};
render();
store.subscribe(render);

// reset function

resetBtnEl.addEventListener("click", () => {
  store.dispatch(reset());
});

// add another match
let newMatchID = 0;
addElementBtnEl.addEventListener("click", () => {
  newMatchID += 1;
  store.dispatch(addAnother(newMatchID));
});

// https://github.com/Learn-with-Sumit/batch-2---assignment-1---scoreboard-pintodas16
// end of newCode

// const allMatchEl = document.querySelector(".all-matches");
// const incrementFormEl = document.querySelector(".incrementForm");
// const decrementFormEl = document.querySelector(".decrementForm");

// const incrementInputEl = document.querySelector(".lws-increment");
// const decrementInputEl = document.querySelector(".lws-decrement");

// const resultEl = document.querySelector(".lws-singleResult");

// const addElementBtnEl = document.querySelector(".lws-addMatch");
// const resetBtnEl = document.querySelector(".lws-reset");

// const INCRIMENT = "increment";
// const DECREMENT = "decrement";
// const RESET = "reset";

// const initialState = [{ id: 0, value: 0 }];

// const increment = (value, id) => {
//   return {
//     type: INCRIMENT,
//     payload: {
//       value: Number(value),
//       id: id,
//     },
//   };
// };
// const decrement = (value, id) => {
//   return {
//     type: DECREMENT,
//     payload: {
//       value: Number(value),
//       id: id,
//     },
//   };
// };

// const reset = () => {
//   return {
//     type: RESET,
//   };
// };
// // reducer function

// const counterReducer = function (state = initialState, action) {
//   if (action.type === INCRIMENT) {
//     let newState = state.map((el) => {
//       if (el.id === action.payload.id) {
//         return {
//           ...el,
//           value: el.value + action.payload.value,
//         };
//       }
//       return { ...el };
//     });
//     return newState;
//   } else if (action.type === DECREMENT) {
//     let newState = state.map((el) => {
//       if (el.id === action.payload.id) {
//         return {
//           ...el,
//           value:
//             el.value - action.payload.value <= 0
//               ? 0
//               : el.value - action.payload.value,
//         };
//       }
//       return { ...el };
//     });
//     return newState;
//   } else if (action.type === RESET) {
//     let newState = state.map((el) => {
//       return {
//         ...el,
//         value: 0,
//       };
//     });
//     return newState;
//   } else if (action.type === "add-another") {
//     return [...state, { id: action.payload, value: 0 }];
//   } else {
//     return state;
//   }
// };

// // create store

// const store = Redux.createStore(counterReducer);
// const render = () => {
//   const curr = store.getState();
//   // const allMatchEl = document.querySelector(".all-matches");
//   const headingEl = allMatchEl.getElementsByClassName("lws-matchName");
//   const resultEl = allMatchEl.getElementsByClassName("lws-singleResult");

//   curr.map((el, index) => {
//     headingEl[index].innerText = `Match ${el.id}`;
//     resultEl[index].innerText = el.value;
//   });
//   console.log(curr);
// };
// render();
// store.subscribe(render);

// incrementFormEl.addEventListener("keypress", (e) => {
//   if (e.key === "Enter") {
//     e.preventDefault();
//     let inputValue = incrementInputEl.value;
//     store.dispatch(increment(inputValue, 0));
//     incrementInputEl.value = "";
//   }
// });

// decrementFormEl.addEventListener("keypress", (e) => {
//   if (e.key === "Enter") {
//     e.preventDefault();
//     let inputValue = decrementInputEl.value;
//     store.dispatch(decrement(inputValue, 0));
//     decrementInputEl.value = "";
//   }
// });

// // reset function

// resetBtnEl.addEventListener("click", () => {
//   store.dispatch(reset());
// });

// // add another match
// let counterId = 0;
// addElementBtnEl.addEventListener("click", () => {
//   // add another match
//   const allMatchEl = document.querySelector(".all-matches");
//   const matchEl = document.querySelector(".match");
//   const createMatchEl = document.createElement("div");
//   createMatchEl.className = "match";

//   createMatchEl.innerHTML = matchEl.innerHTML;
//   allMatchEl.appendChild(createMatchEl);
//   counterId += 1;
//   // console.log(counterId);
//   store.dispatch({
//     type: "add-another",
//     payload: counterId,
//   });
//   console.log(initialState);
//   console.log("hello");
// });
