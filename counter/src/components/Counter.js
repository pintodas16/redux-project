function Counter({ increment, decrement, count, id }) {
  //   const [count, setCount] = useState(0);
  //   const increment = () => {
  //     setCount((prev) => prev + 1);
  //   };
  //   const decrement = () => {
  //     setCount((prev) => (prev <= 0 ? 0 : prev - 1));
  //   };
  return (
    <div class="p-4 h-auto flex flex-col items-center justify-center space-y-5 bg-white rounded shadow">
      <div class="text-2xl font-semibold" id="counter">
        {count}
      </div>
      <div class="flex space-x-3">
        <button
          class="bg-indigo-400 text-white px-3 py-2 rounded shadow"
          id="increment"
          onClick={() => increment(id)}
        >
          Increment
        </button>
        <button
          class="bg-red-400 text-white px-3 py-2 rounded shadow"
          id="decrement"
          onClick={() => decrement(id)}
        >
          Decrement
        </button>
      </div>
    </div>
  );
}
export default Counter;
