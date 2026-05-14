let x = 60;
function foo() {
  console.log(x);
}
function bor() {
  let x = 20;
  foo();
}
bor();
