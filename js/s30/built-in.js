// const fruits = ["apple", "orange", "grape", "peach"];
// const text = fruits.join("\n");
// console.log(text);

// const a = 3;
// console.log(a);
// console.log(a.toString());

// const nums = [1, 2, 3];
// console.log(nums);
// console.log(nums.toString());

// const nums = [1, 2, 3, 4, 5];
// const total = nums.reduce((result, current) => {
//     return result + current;
// });
// console.log(total);

// const total = nums.reduce((result, current) => {
//     return result * current;
// }, 1);
// console.log(total);

// find the gratest number:
// const nums = [12, 10, 2, 17, 14, 18, 15];
// const final = nums.reduce((result, current) => {
//     if (result > current) {
//         return result;
//     }
//     return current;
// });
// console.log(final);

// built-in methods in string:
// const firstname = "   mohammad    ";
// console.log(firstname.trimStart());

// const text = "I like programming. JavaScript is my favorit language.";
// console.log(text.length);
// if (text.includes("programm")) {
//     console.log("yes");
// }

// if (text.toLowerCase().startsWith("i like j")) {
//     console.log("yes");
// }

// if (text.endsWith("age.")) {
//     console.log("yes");
// }

// console.log(text.slice(0, 7));

// console.log(text.substring(0, 7));

// const user = {
//     name: "ali",

//     getUserNameLength() {
//         return this.name.length;
//     },
//     createFullName(lastName) {
//         return `${this.name} ${lastName}`;
//     },
// };
// console.log(user.getUserNameLength());
// console.log(user.createFullName("rezaii"));

// const fruits = "apple & banana & peach";
// console.log(fruits);
// const fu = fruits.split("&").map((i) => i.trim());
// console.log(fu);
// // fruits.split("&").forEach((i) => console.log(i.trim()));
// console.log(fu.join(" / "));

const text =
    "I like 85 programming. JavaScript is 41 my favorit language. I like 7 javascript.";

// const newText = text.replace("like", "love");
// console.log(newText);

// const newText = text.replaceAll("like", "love");
// console.log(newText);

// const newText = text.replace(/JavaScript/gi, "js");
// const newText = text.replace(/\d/gi, "*");
// const newText = text.replace(/\w/gi, "*");
// const newText = text.replace(/\s/gi, "*");
// const newText = text.replace(/[a-zA-Z0-9]/g, "*");
// console.log(newText);

// const result = text.match(/[0-9]/g);
// const result = text.match(/\s/g);
// console.log(result);

// const result = text.search(/[0-9]/g);
// console.log(result);
