import SubDetails from "./subDetails";
import UserDetails from "./UserDetails";
import UserHeading from "./UserHeading";
import UserImage from "./UserImage";

// function printUsers(){
//     for (let i = 0; i < userList.length; i++) {
//         console.log(userList[i].fullname)
//     }
// }
// printUsers();

export default function UserCard({ user }) {
    const bgColor = user.age >= 40 ? "bg-black" : "bg-white";
    const textColor = user.age >= 40 ? "text-gray-100" : "text-gray-950";

    const isLA = user.city === "LA" ? true : false;

    return (
        <div
            className={`border rounded-md px-4 py-2 shadow-md shadow-gray-700 ${bgColor} ${textColor}`}
        >
            <div className="flex items-center border-b pb-2 justify-between">
                <div className="flex gap-4 items-center">
                    <UserImage image={user.image} />
                    <UserHeading
                        userHeading={{
                            fullname: user.fullname,
                            job: user.job,
                        }}
                    />
                </div>
                {isLA && (
                    <div className="w-8 h-8 bg-red-500 rounded-4xl flex items-center justify-center">
                        <span className="text-white font-bold">LA</span>
                    </div>
                )}
            </div>
            <UserDetails
                uDetails={{
                    city: user.city,
                    age: user.age,
                    email: user.email,
                }}
                address="Hamilton Street"
            />
            <SubDetails>
                {user.phoneNumber && (
                    <span>PhoneNumber: {user.phoneNumber}</span>
                )}
                {user.income && <span>Income: {user.income}</span>}
            </SubDetails>
        </div>
    );
}
