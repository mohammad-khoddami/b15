const numbers = [1, 2, 3, 4, 5];

function operator(array, callback, initialValue = 0) {
    let result = initialValue;
    for (let i = 0; i < array.length; i++) {
        const element = array[i];
        result = callback(element, result);
    }
    return result;
}

function sum(a, total) {
    return a + total;
}
const sumResult = operator(numbers, sum);

// const sumResult = operator(numbers, (a, total) => {
//     return a + total;
// });

const multiplyResult = operator(
    numbers,
    (a, total) => {
        return a * total;
    },
    1,
);
console.log(sumResult);
console.log(multiplyResult);
