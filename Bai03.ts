
type Callback = (num: number) => void;
function processArray(arr: number[], callback: Callback): void {
  arr.forEach((value: number, index: number): void => {
    setTimeout((): void => {
      callback(value);
    }, (index + 1) * 1000); 
  });
}
processArray([1, 2, 3, 4, 5], (num: number): void => {
  console.log("Phan tu thu:", num);
});
