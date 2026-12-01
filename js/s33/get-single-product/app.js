const singleProductDiv = document.getElementById("single-product");

async function getSingleProduct() {
    const response = await fetch("https://dummyjson.com/products/1", {
        method: "GET",
    });
    const result = await response.json();

    singleProductDiv.innerHTML = `
        <div class="product">
            <img src='${result.images[0]}' alt='${result.title}' width="200px" height="200px"/>
            <h1>${result.title}</h1>
            <span>Price: ${result.price}</span>
        </div>
    `;
}
