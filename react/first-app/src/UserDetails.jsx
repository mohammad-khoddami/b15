export default function UserDetails({ uDetails, address }) {
    return (
        <div className="flex flex-col pt-2">
            <span>Age: {uDetails.age}</span>
            <span>City: {uDetails.city}</span>
            <span>Email: {uDetails.email}</span>
            <span>Address: {address}</span>
        </div>
    );
}
