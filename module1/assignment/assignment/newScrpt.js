const initialState = {
  matches: [
    { id: 0, value: 0 },
    { id: 1, value: 0 },
  ],
};

// console.log(ans);
let ans = initialState.matches.map((el) => {
  if (el.id === 1) {
    let state = {
      ...el,
      value: el.value + 5,
    };
    return state;
  }
});
console.log(ans);
