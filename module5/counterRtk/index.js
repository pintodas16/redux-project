const store = require("./app/store");
const { counterActions } = require("./features/counter/counterSlice");
const {
  dynamicCounterActions,
} = require("./features/dynamicCounter/dynamicCounter");
const { fetchPosts } = require("./features/post/postSlice");

// console.log(`initialState ${JSON.stringify(store.getState())}`);
store.subscribe(() => {
  console.log(store.getState());
});

// store.dispatch(counterActions.increment());
// store.dispatch(dynamicCounterActions.increment(2));
store.dispatch(fetchPosts());
