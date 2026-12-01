// var nums = [4, 6, 7, 2, 1, 5];
// var sum = 0;
// for (var i = 0; i < nums.length; i++) {
//     sum = sum + nums[i];
// }

//2.
// for (var i = 0; i <= 20; i += 2) {
//     console.log(i);
// }

// for (var i = 0; i <= 20; i++) {
//     if (i % 2 === 0) {
//         console.log(i);
//     }
// }

//3.
// var students = [
//     { name: "mamad", score: 20 },
//     { name: "mojtaba", score: 0 },
//     { name: "papa", score: 19 },
//     { name: "mori", score: 3 },
// ];
// for (var i = 0; i < students.length; i++) {
//     console.log(students[i].name + " " + students[i].score);
// }

//4.
// var nums = [5, 11, 10, -2, 0, 14, 17, 19];
// var count = 0;
// for (var i = 0; i < nums.length; i++) {
//     if (nums[i] > 10) {
//         count++;
//         console.log(nums[i]);
//     }
// }
// console.log(count);

//5.
// var nums = [10, 20, 21, 43, -12, -17, 52, 13, 0];

// var maxEven = null;
// var minOdd = null;
// for (var i = 0; i < nums.length; i++) {
//     if (nums[i] % 2 === 0) {
//         if (maxEven === null || maxEven < nums[i]) {
//             maxEven = nums[i];
//         }
//     } else {
//         if (minOdd === null || minOdd > nums[i]) {
//             minOdd = nums[i];
//         }
//     }
// }

var products = [
    { name: "chips", category: "snake", price: 2, discount: 0, count: 5 },
    {
        name: "ice cream",
        category: "snake",
        price: 1.5,
        discount: 1,
        count: 10,
    },
    { name: "yougrt", category: "diary", price: 3, discount: 5, count: 1 },
    { name: "mouse", category: "it", price: 50, discount: 2, count: 2 },
    { name: "screen", category: "it", price: 120, discount: 10, count: 1 },
];
// for (var i = 0; i < products.length; i++) {
//     if (products[i].category === "snake" || products[i].category === "it")
//         console.log(products[i].name);
// }

// var sum = 0;
// for (var i = 0; i < products.length; i++) {
//     var a = products[i].count * products[i].price;
//     var b = a - a * (products[i].discount / 100);
//     sum += b;
// }
// console.log(sum);

// var i = 0;
// while (i < 0) {
//     console.log("hello");
//     i++;
// }

// var j = 0;
// do {
//     console.log("hello J");
//     j++;
// } while (j < 0);
