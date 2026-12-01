// const numbers = [2, 5, 3, 14, 13, 11, 17, 16];

// function filterBigNumber(array) {
//     const newNumbers = [];
//     for (let i = 0; i < array.length; i++) {
//         const element = array[i];

//         if (element > 10) {
//             newNumbers.push(element);
//         }
//     }
//     return newNumbers;
// }

// const bigNumbers = filterBigNumber(numbers);
// console.log(bigNumbers);

// function filterSmallNumber(array) {
//     const newNumbers = [];
//     for (let i = 0; i < array.length; i++) {
//         const element = array[i];

//         if (element < 10) {
//             newNumbers.push(element);
//         }
//     }
//     return newNumbers;
// }

// const smallNumbers = filterSmallNumber(numbers);
// console.log(smallNumbers);

const numbers = [2, 5, 3, 14, 13, 11, 17, 16];

function filter(array, callback) {
    const newNumbers = [];
    for (let i = 0; i < array.length; i++) {
        const element = array[i];

        const result = callback(element);
        if (result) newNumbers.push(element);
    }
    return newNumbers;
}

function bigNumbers(a) {
    if (a > 10) return true;
    return false;
}

function smallNumbers(a) {
    if (a < 10) return true;
    return false;
}

function evenNumbers(a) {
    if (a % 2 === 0) return true;
    return false;
}

const a = filter(numbers, bigNumbers);
const b = filter(numbers, smallNumbers);
const c = filter(numbers, (a) => {
    // if (a % 2 === 0) return true;
    // return false;
    return a % 2 === 0 ? true : false;
});

const d = filter(numbers, (a) => {
    // if (a % 2 !== 0) return true;
    // return false;
    return a % 2 !== 0 ? true : false;
});

// const e = filter(numbers, (a) => (a % 2 !== 0 ? true : false));

console.log(a);
console.log(b);
console.log(c);
console.log(d);
