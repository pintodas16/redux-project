const { configureStore } = require("@reduxjs/toolkit");
const counterSlice = require("../features/counter/counterSlice");
const dynamicCounterSlice = require("../features/dynamicCounter/dynamicCounter");
const postReducer = require("../features/post/postSlice");
const { createLogger } = require("redux-logger");
const logger = createLogger();

const store = configureStore({
  reducer: {
    counter: counterSlice,
    dynamicCounter: dynamicCounterSlice,
    post: postReducer,
  },
  middleware: (applyDefaultMiddleware) => {
    return applyDefaultMiddleware().concat(logger);
  },
});
module.exports = store;
