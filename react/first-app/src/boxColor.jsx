import { useState } from "react";

export default function BoxColor() {
    const [color, setColor] = useState("white");

    function changeColor() {
        // if(color === "white"){
        //     setColor("black");
        // }else{
        //     setColor("white")
        // }
        setColor(color === "white" ? "black" : "white");
    }

    return (
        <div
            className={`w-10 h-10 bg-${color} border`}
            onClick={changeColor}
        ></div>
    );
}
