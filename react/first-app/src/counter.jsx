import { useState } from "react";

export default function Counter() {
    // let count = 0;

    const [count, setCount] = useState(0);

    function handleClick() {
        setCount(count + 1);
        // count += 1;
        // console.log(count);
    }
    return (
        <div className="p-4">
            <span>{count}</span>
            <button
                className="border px-2 rounded-md cursor-pointer"
                onClick={handleClick}
            >
                +
            </button>
        </div>
    );
}
