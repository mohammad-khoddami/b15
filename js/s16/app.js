// var factories = [
//     {
//         name: "Toyota",
//         location: {
//             country: "Japan",
//             city: "toyata city",
//             street: "abc",
//         },
//         createYean: "1937.02.14",
//         cars: [
//             {
//                 name: "camery",
//                 createYear: 2005,
//                 colors: ["white", "black", "gray"],
//                 maxSpeen: 210,
//                 options: [{ name: "seat heater", year: 2016 }],
//             },
//             {
//                 name: "chr",
//                 createYear: 2018,
//                 colors: ["white", "black", "gray"],
//                 maxSpeen: 210,
//                 options: [{ name: "seat heater", year: 2018 }],
//             },
//         ],
//     },
//     {},
//     {},
// ];

// console.log(factories[0].cars[1].colors);
// console.log(factories[0].cars[0].options[0].year);
// console.log("a", "b", "c");
// console.log("a" + "b" + "c");

// +, -, * , /, =
// var a = 5;
// var b = 2;
// var sum = a + b;
// var diff = a - b;
// console.log(sum);
// console.log(diff);
// console.log(b - a);

// var a = 10;
// var b = "a";
// console.log(a + b);
// console.log(b + a);
// console.log(a - b); // NaN = not a number

// var a = 10;
// var b = 3;
// console.log(b);
// b = a - b;
// console.log(b);
// b = "hello";
// console.log(b);

// var a = 10;
// var b = 3;
// // b += a; //b = a + b;
// // b -= a; // b = b-a
// // b *= a;
// // b /= a;
// console.log(b);

// var a = 10;
// // a=a+1;   a+=1; a++
// // a++;
// // a += 3;
// a++;
// a++;
// a++;
// console.log(a);

// var a = 2;
// var b = a ** 3;
// console.log(b);

// var a = 9;
// var b = 2;
// var c = a % b; //modify
// console.log(c);

// var a = 10 + 5 * 3; // */ +-
// var b = (10 + 5) * 3; // change operator order with paranthesis
// console.log(a, b);

// var age = 18;
// if (age >= 18) {
//     console.log("I can get driver license");
// }
// if (age == "18m") {
//     console.log("I can get driver license");
// }

// console.log("continue");

// var myName = "mohammad";
// if (myName !== "mohammad") {
//     console.log("hello", myName);
// }

// var hasCar = false;
// if (!hasCar) {
//     console.log("Drive");
// }

// var hasElectricty = false;
// if (hasElectricty) {
//     console.log("work with laptop");
// } else {
//     console.log("cannot work with laptop");
// }
// console.log("rest");

var age = 20;
var hasCar = false;
//logical operator
if (age >= 18 || hasCar) {
    console.log("Can Drive");
} else {
    console.log("Cannot Drive");
}
