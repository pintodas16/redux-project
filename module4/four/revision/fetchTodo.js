const fetch = require("node-fetch");

const fetchTodo = async (dispatch, state) => {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/todos?_limit=5"
  );
  const todos = await response.json();
  //   console.log(todos);
  dispatch({
    type: "todos/todoLoded",
    payload: todos,
  });
};
module.exports = {
  fetchTodo,
};
