// var name = "nima";

//ES6:
// let lastname = "mohammad";

// if (true) {
//     var a = "a";
// }
// console.log(a);

// let b = "b";
// if (true) {
//     let a = "a";
//     b = 12;
//     console.log(a);
// }
// console.log(b);

// function test() {
//     var a = "a";
//     if (true) {
//         var a = "a1";
//         console.log(a);
//     }
//     console.log(a);
// }
// test();

// function test() {
//     let a = "a";
//     if (true) {
//         let a = "a1";
//         console.log(a);
//     }
//     console.log(a);
// }
// test();

// let a = 10;
// let a = 20;
// console.log(a);

// var a = 10;
// let a = 20;
// console.log(a);

// Hoisting :
// console.log(a);
// var a = 10;
/*
var a;
console.log(a);
a = 10;
*/

// console.log(a);
// let a = 10;

// const firstName = "mohammad";
// if (true) {
//     const firstName = "ali";
//     console.log(firstName);
// }
// console.log(firstName);

// const names = ["ali", "aria", "mohammad"];
// names[1] = "nima";
// console.log(names);

// const user = {
//     firstname: "amir",
//     lastname: "rezaii",
// };
// user.firstname = "nima";
// console.log(user);

// declaration function:
// const result = sum(2, 3);
// function sum(a, b) {
//     return a + b;
// }
// console.log(result);

// expresion function:
// const result = sum(2, 3);
// const sum = function (a, b) {
//     return a + b;
// };
// console.log(result);

// arrow function:
// const sum = (a, b) => {
//     return a + b;
// };
// const sum = (a, b) => a + b;

// const user = {
//     firstname: "asal",
//     lastname: "dolatshahi",
// };

// const { firstname, lastname } = user;

// console.log(firstname, lastname);

const arr = ["asal", "faezeh"];

const [firstUser, secondUser] = arr;
const [, sUser] = arr;

console.log(firstUser, secondUser);
