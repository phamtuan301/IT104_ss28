
type Callback = (result: number) => void;
function calculate(a: number, b: number, callback: Callback): void {
  const sum: number = a + b;
  callback(sum);
}
calculate(30, 1, (result: number): void => {
  console.log("Result:", result);
});
