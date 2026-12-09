import UserFullname from "./UserFullname";
import UserJob from "./UserJob";

export default function UserHeading({ userHeading }) {
    return (
        <div>
            <UserFullname fullname={userHeading.fullname} />
            <UserJob job={userHeading.job} />
        </div>
    );
}
