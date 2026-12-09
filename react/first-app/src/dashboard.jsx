import React from "react";

// export default function Dashboard(props) {
//     if (props.isLogin) {
//         return <h1>Hello</h1>;
//     }
//     return <h1>Please Login</h1>;
// }

// export default function Dashboard(props) {
//     return props.isLogin ? <h1>Hello</h1> : <h1>Please Login</h1>;
// }

// export default function Dashboard(props) {
//     return <h1>{props.isLogin ? "Hello" : "Please Login"}</h1>;
// }

// export default function Dashboard(props) {
//     return <div>{props.isLogin && <h1>Hello</h1>}</div>;
// }

export default function Dashboard({ isLogin }) {
    // const { isLogin } = props;
    const result = <h1>{isLogin ? "Hello" : "Please Login"}</h1>;

    return <div>{result}</div>;
}

//destructure:
// const user = {
//     firstname: "asal",
//     lastname: "dolatshahi",
// };
// const { firstname, lastname } = user;
// console.log(firstname, lastname);

// const arr = ["asal", "faezeh"];
// const [firstUser, secondUser] = arr;
// const [, sUser] = arr;
// console.log(firstUser, secondUser);
