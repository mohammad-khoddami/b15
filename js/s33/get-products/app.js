const content = document.getElementById("content");

// function getProducts() {
//     const response = fetch("https://dummyjson.com/products").then((res) => {
//         res.json().then((result) => {
//             console.log(result);
//         });
//     });
// }

async function getProducts() {
    const response = await fetch("https://dummyjson.com/products");
    const result = await response.json();
    const products = result.products;

    const productsDiv = products.map(
        (p) => `
        <div>
            <img src='${p.images[0]}' alt='${p.title}' width="100px" height="100px"/>
        </div>
    `,
    );

    content.innerHTML = productsDiv.join("");
    console.log(productsDiv);
}
