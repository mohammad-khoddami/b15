// console.log("line 1");
// console.log("line 2");
// console.log("line 3");

// console.log("line 1");
// line2Fn();
// console.log("line 3");

// function line2Fn() {
//     for (let i = 0; i < 1_000_000_000; i++) {
//         for (let j = 0; j < 10; j++) {}
//     }
//     console.log("line 2");
// }

// console.log("line 1");
// line2Fn(() => {
//     console.log("line 3");
// });
// console.log("line 4");

// function line2Fn(callback) {
//     setTimeout(() => {
//         console.log("line 2");
//         callback();
//     }, 2000);
// }

//js is a single Thread -> event loop

function run() {
    const task = new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve("I recerived data");
        }, 2000);
    });
    return task;
}

console.log("line 1");
run()
    .then((a) => {
        console.log(a);
        console.log("line 2");
        console.log("line 3");
    })
    .catch(() => {
        console.log("error");
    })
    .finally(() => {
        console.log("finally");
    });

//Microtask Queue
