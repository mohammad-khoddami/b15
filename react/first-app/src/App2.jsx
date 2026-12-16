import React, { useState } from "react";
import FetchProducts from "./fetchProducts";
import ScreenResize from "./screenResize";

export default function App2() {
    const [show, setShow] = useState(true);
    return (
        <div>
            {/* <FetchProducts /> */}
            <button onClick={() => setShow(!show)} className="border rouded-sm">
                {show ? "hide" : "show"}
            </button>
            {show && <ScreenResize />}
        </div>
    );
}
