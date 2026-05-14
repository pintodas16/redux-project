const array = [1, 2, 3, 4, 5];
let ans = array.reduce((prevValue, current) => {
  return prevValue + current;
}, 0);
console.log(ans);
