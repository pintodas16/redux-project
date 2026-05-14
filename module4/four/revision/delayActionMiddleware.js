const fetch = require("node-fetch");
const delayActionMiddleware = (store) => (next) => (action) => {
  if (action.type === "todos/toAdded") {
    setTimeout(() => {
      next(action);
    }, 2000);

    return;
  }
  return next(action);
};

const fetchTodoMiddleware = (store) => (next) => async (action) => {
  if (typeof action === "function") {
    console.log("hello");
    return action(store.dispatch, store.getState());
  }
  return next(action);
};
module.exports = { delayActionMiddleware, fetchTodoMiddleware };
