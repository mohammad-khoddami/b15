// import Text from "./text";

import Dashboard from "./dashboard";
import UserCard from "./UserCard";

const userList = [
    {
        fullname: "Mohammad Khoddami",
        job: "FullStack Dev",
        age: 40,
        city: "LA",
        email: "example@gmail.com",
        image: "../public/favicon.svg",
    },
    {
        fullname: "Mohammad Khoddami",
        job: "FullStack Dev",
        age: 30,
        city: "London",
        email: "example@gmail.com",
        image: "../public/favicon.svg",
    },
    {
        fullname: "Mohammad Khoddami",
        job: "FullStack Dev",
        age: 50,
        city: "London",
        email: "example@gmail.com",
        image: "../public/favicon.svg",
    },
    {
        fullname: "Mohammad Khoddami",
        job: "FullStack Dev",
        age: 20,
        city: "London",
        email: "example@gmail.com",
        image: "../public/favicon.svg",
    },
    {
        fullname: "Mohammad Khoddami",
        job: "FullStack Dev",
        age: 35,
        city: "LA",
        email: "example@gmail.com",
        image: "../public/favicon.svg",
    },
    {
        fullname: "Mohammad Khoddami",
        job: "FullStack Dev",
        age: 52,
        city: "London",
        email: "example@gmail.com",
        image: "../public/favicon.svg",
    },
];

// function printSingleUser(user) {
//     console.log(user.fullname);
// }

// for (let i = 0; i < userList.length; i++) {
//     printSingleUser(userList[i]);
// }

// let isLogin = false;

export default function App() {
    return (
        // <div>
        //     <h1>Hello</h1>
        //     <Text />
        // </div>
        <div className="p-4 grid grid-cols-4 gap-4">
            {userList.map((item, i) => {
                return <UserCard key={i} user={item} />;
            })}
        </div>
        // <div>
        //     <Dashboard isLogin={isLogin} />
        // </div>
    );
}

// export function App2() {
//     return <h1>App 2</h1>;
// }
// export function App3() {
//     return <h1>App 3</h1>;
// }
