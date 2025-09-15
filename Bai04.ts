
type Callback = (num: number) => void;
function displayNumbers(callback: Callback, delay: number): void {
  let current: number = 1;
  setInterval((): void => {
    callback(current);
    current++;
  }, delay);
}
displayNumbers((num: number): void => {
  console.log("So thu tu:", num);
}, 1000);
