/**
 * var sumPrice = 1200;
 * > 1000 -> 20%
 * 500 - 999 -> 10%
 * 200- 499 -> 5%
 * below -> no discount
 */
// var sumPrice = 1200;
// if (sumPrice > 1000) {
//     console.log("final price: " + (sumPrice - (sumPrice * 20) / 100));
// } else if (sumPrice >= 500 && sumPrice <= 999) {
//     console.log("final price: " + (sumPrice - (sumPrice * 10) / 100));
// } else if (sumPrice >= 200 && sumPrice <= 499) {
//     console.log("final price: " + (sumPrice - (sumPrice * 5) / 100));
// } else {
//     console.log("final price: " + sumPrice);
// }

/**
 * var username = "abc"
 * var password = "123"
 * login with username and password
 */
// var username = "abcde";
// var password = 123456;

// if (username === "abcde" && password === 123456) {
//     console.log("login successful");
// } else {
//     console.log("invalid credentials");
// }

/***
 * array of 3 students. each student has name, score.
 * if average score is grather 18 -> students can attend an event
 */
// var students = [
//     { name: "ali", score: 18 },
//     { name: "mohammad", score: 20 },
//     { name: "faeze", score: 18 },
// ];
// var avg =
//     (students[0].score + students[1].score + students[2].score) /
//     students.length;
// if (avg >= 18) {
//     console.log("attend");
// } else {
//     console.log("cannot attend");
// }
/*
 * array of cars. if maxSpeed in each car is grather than 180 -> print "this factory is good"
 */
// var carFactory = [
//     { name: "tara", maxSpeed: 200 },
//     { name: "207", maxSpeed: 180 },
//     { name: "rana", maxSpeed: 170 },
// ];
// if (
//     carFactory[0].maxSpeed > 180 &&
//     carFactory[1].maxSpeed > 180 &&
//     carFactory[2].maxSpeed > 180
// ) {
//     console.log("this factory is good");
// }

// nested if
// var country = "iran";
// var city = "isfahan";
// var region = 1;

// if (country === "iran") {
//     if (city === "isfahan") {
//         if (region === 1) {
//             console.log("Azar Bridge");
//         } else if (region === 2) {
//             console.log("Azadi squre");
//         }
//     } else if (city === "tehran") {
//         if (region === 1) {
//             console.log("Tajrish Squere");
//         } else if (region === 2) {
//             console.log("Vanak Street");
//         }
//     }
// } else {
//     console.log("no iran");
// }

// var user = [
//     {
//         firstname: "mohammad",
//         lastname: "keykhosravi",
//         phoneNumber: null,
//         nationalCode: null,
//     },
//     {
//         firstname: "asal",
//         lastname: "dolatshahi",
//         phoneNumber: "0145214214",
//         nationalCode: null,
//     },
// ];

// var currentUser = user[1];

// if (currentUser.firstname === null) {
//     console.log("Enter Firstname");
// } else {
//     if (currentUser.lastname === null) {
//         console.log("Enter Lastname");
//     } else {
//         if (currentUser.phoneNumber === null) {
//             console.log("Enter Phone number");
//         } else {
//             if (currentUser.nationalCode === null) {
//                 console.log("Enter National Code");
//             } else {
//                 console.log("Register is successed");
//             }
//         }
//     }
// }

/**
 * Ternary Operation
 */

// var country = "iran";
// var canAttend = country === "iran" ? "yes" : "no";
// console.log(canAttend);

// var country = "iran";
// var age = 19;

// var canDrive =
//     country === "iran"
//         ? age > 18
//             ? "you can"
//             : "you cannot"
//         : age > 20
//           ? "you can"
//           : "you cannot";

//discount
// var isMember = true;
// var hasBuy = true;

// var member = isMember ? (hasBuy ? "discount" : "notdiscount") : "notdiscount";
// console.log(member);

// LOOP

// var students = [
//     { name: "ali", score: 18 },
//     { name: "mohammad", score: 20 },
//     { name: "faeze", score: 18 },
//     { name: "asal", score: 18 },
//     { name: "sahar", score: 18 },
// ];
// var avg =
//     (students[0].score +
//         students[1].score +
//         students[2].score +
//         students[3].score +
//         students[4].score) /
//     students.length;

// for (var i = 0; i < 5; i += 1) {
//     console.log(i);
// }

// for (var i = 1; i <= 10; i++) {
//     console.log("item " + i);
// }

// var arr = ["nima", "amin", "reza", "homan"];
// console.log(arr[0]);
// console.log(arr[1]);
// console.log(arr[2]);
// console.log(arr[3]);

// for (var i = 0; i < arr.length; i++) {
//     console.log(arr[i]);
// }

/**
 * 1.
 * var nums = [20,25,10,11,17,14];
 * print sum of the numbers.
 *
 * 2.
 * print even numbers from 0 to 20
 *
 * 3.
 * we have an array of students. each students has name and score. print each student name and score like (ali: 20)
 *
 * 4. count of numbers grather than 10 in this array: [5,11, 10, -2, 0, 14, 17, 19]
 *
 * 5. in this array find the max even and min odd: [10, 20, 21, 43, -12, -17, 52, 13, 0]
 *
 */
