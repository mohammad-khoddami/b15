import UserDetails from "./UserDetails";
import UserHeading from "./UserHeading";
import UserImage from "./UserImage";

export default function UserCard() {
    return (
        <div className="w-fit border rounded-md px-4 py-2 ml-2 mt-2 bg-black text-gray-100 shadow-md shadow-gray-700">
            <div className="flex gap-4 items-center border-b pb-2">
                <UserImage />
                <UserHeading />
            </div>
            <UserDetails />
        </div>
    );
}
