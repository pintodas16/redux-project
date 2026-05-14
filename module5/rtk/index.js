const store = require("./app/store");
const { counterActions } = require("./feauture/counter/counterSlice");

store.subscribe(() => {
  console.log(store.getState());
});

store.dispatch(counterActions.increment());
store.dispatch(counterActions.increment());
