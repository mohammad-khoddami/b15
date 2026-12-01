// const response1 = fetch("https://dummyjson.com/pro").then((res) => {
//     if (res.status === 200) {
//         res.json().then((a) => console.log(a));
//     } else {
//         console.log("error");
//     }
// });
// console.log("end");

// fetch("https://jsonplaceholder.typicode.com/posts/2")
//     .then((resp) => {
//         resp.json().then((a) => console.log(a));
//     })
//     .catch((error) => console.log(error));

const response = await fetch("https://jsonplaceholder.typicode.com/posts");
const result = await response.json();
// console.log(result.map((post) => post.title));
result.forEach((post) => console.log(`${post.title.substring(0, 10)}...`));
console.log("end");
