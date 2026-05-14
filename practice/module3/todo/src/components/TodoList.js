import Todo from "./Todo";
import { useSelector } from "react-redux";
function TodoList() {
  const todos = useSelector((state) => state.todos);
  const filters = useSelector((state) => state.filters);
  return (
    <div className="mt-2 text-gray-700 text-sm max-h-[300px] overflow-y-auto">
      {/* <!-- todo --> */}
      {todos
        .filter((todo) => {
          const { status } = filters;
          switch (status) {
            case "complete":
              return todo.completed;
            case "incomplete":
              return !todo.completed;
            default:
              return true;
          }
        })
        .map((todo) => {
          return <Todo key={todo.id} todos={todo} />;
        })}
    </div>
  );
}
export default TodoList;
