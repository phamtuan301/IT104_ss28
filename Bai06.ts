type callBack = () => void;
function task1 (callback: callBack): void {
  setTimeout((): void => {
    console.log("Task 1 completed");
    callback();
  }, 1000);
}
function task2 (callback: callBack): void {
  setTimeout((): void => {
    console.log("Task 2 completed");
    callback();
  }, 1500);
}
function task3 (callback: callBack): void {
  setTimeout((): void => {
    console.log("Task 3 completed");
    callback();
  }, 2000);
}
task1(() => {
    task2(() => {
        task3(() => {
            console.log("All tasks completed");
        });
    });
})