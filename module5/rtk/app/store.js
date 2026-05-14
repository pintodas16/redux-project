const configureStore = require("@reduxjs/toolkit").configureStore;
const counterReducer = require("../feauture/counter/counterSlice");

const store = configureStore({
  reducer: {
    counter: counterReducer,
  },
});
module.exports = store;
