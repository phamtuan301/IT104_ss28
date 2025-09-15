
type Callback<T> = (item: T) => boolean;
function myFilter<T>(arr: T[], value: T, callback: Callback<T>): T[] {
    const result: T[] = [];
    for (let item of arr) {
        if (item === value && callback(item)) {
            result.push(item);
        }
    }
    return result;
}
const numbers: number[] = [1, 2, 2, 3, 4, 5, 6];
const callback = (num: number) => true;
console.log(myFilter(numbers, 2, callback)); 
console.log(myFilter(numbers, 10, callback)); 
