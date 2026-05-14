let state = [
  { id: 0, value: 12 },
  { id: 1, value: 12 },
  { id: 2, value: 12 },
];
console.log(typeof state);
let newstate = state.map((el) => {
  return {
    ...el,
    value: 0,
  };
});
console.log(state);
console.log(newstate);

console.log(typeof newstate);
console.log(typeof state);
