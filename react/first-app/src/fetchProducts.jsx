import React, { useState, useEffect } from "react";

export default function FetchProducts() {
    const [reload, setReload] = useState(false);
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        async function fetchAllProducts() {
            setIsLoading(true);
            const response = await fetch("https://dummyjson.com/products");
            const result = await response.json();
            // products = result;
            console.log(result.products);
            setProducts(result.products);
            setIsLoading(false);
        }

        fetchAllProducts();
    }, [reload]);

    function handleReload() {
        setReload(!reload);
    }

    if (isLoading) {
        return (
            <div>
                <h2>Loading...</h2>
            </div>
        );
    }

    return (
        <div>
            <button
                onClick={handleReload}
                className="border rounded-sm cursor-pointer active:bg-red-500"
            >
                Reload
            </button>
            {products.map((p) => {
                return <p key={p.id}>{p.title}</p>;
            })}
        </div>
    );
}
