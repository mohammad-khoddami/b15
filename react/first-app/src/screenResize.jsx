import React, { useEffect, useState } from "react";

export default function ScreenResize() {
    const [screen, setScreen] = useState({
        width: window.innerWidth,
        height: window.innerHeight,
    });

    function changeScreenSize() {
        setScreen({
            width: window.innerWidth,
            height: window.innerHeight,
        });
        console.log(window.innerWidth);
    }

    useEffect(() => {
        addEventListener("resize", changeScreenSize);

        //cleanup function
        return () => {
            removeEventListener("resize", changeScreenSize);
        };
    }, []);

    return (
        <div className="border w-fit">
            <p>Width: {screen.width}</p>
            <p>Height: {screen.height}</p>
        </div>
    );
}
