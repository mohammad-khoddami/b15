// Object = شی

// var a1 = "name";

// var product = {
//     name: "iphone 18",
//     model: "apple",
//     price: 1000,
//     stock: 5,
// };

// // console.log(product[a1]); //product.model

// // car
// var a2 = "maxSpeed";
// a2 = "factory";

var car = {
    name: "207",
    factory: "lkco",
    maxSpeed: 200,
};
// console.log(car[a2]);

// Array has multiple Element
// var students = ["shahrzad", "asal", "faezeh", "amir", "sahar"];
// console.log(students[8]);

var name = "shahrzad";

var students = [
    {
        firstname: name,
        lastname: "ashouri",
        assets: ["glass", "shoes", "laptop", car],
    },
    {
        firstname: "asal",
        lastname: "dolatshahi",
        assets: [
            { name: "iphone18", model: "apple", price: 1000 },
            "laptop",
            "bag",
        ],
    },
    { firstname: "faeze", lastname: "fallahian", assets: ["jacket", "laptop"] },
    { firstname: "amir", lastname: "hosseini" },
    { firstname: "sahar", lastname: "ashrafi" },
    { firstname: "sara", lastname: "shiasi" },
];
// console.log(students[2].firstname);
// console.log(students[4].lastname);
// console.log(students[1].assets[0].price);
// console.log(
//     students[1].firstname +
//         " has an " +
//         students[1].assets[0].name +
//         " which price is " +
//         students[1].assets[0].price,
// );

// console.log(students[0].assets[3]);

// productName
var productName = ["laptop", "mobile", "mouse"];
var colorList = ["red", "yellow", "blue", "gray"];
// product
var product = [
    { name: productName[0], color: colorList[3] },
    { name: productName[1], color: colorList[1] },
    { name: productName[2], color: colorList[0] },
];
console.log(product[1].color);

/**
 * Array of car factories
 * each factory has a name, location (object), create date, cars,
 * each car(object) has name, create year, color list, max speed, options
 * each option has some properties
 */
