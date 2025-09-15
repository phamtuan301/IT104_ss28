
type Callback = () => void;
function delayedCallback(callback: Callback, delay: number): void {
  setTimeout((): void => {
    callback();
  }, delay);
}
delayedCallback((): void => {
  console.log("Delayed 4 seconds");
}, 4000);
