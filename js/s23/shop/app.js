function printProduct() {
    var allCards = "";
    for (var i = 0; i < products.length; i++) {
        allCards += card(products[i]);
    }

    var container = document.querySelector("#container");
    container.innerHTML = allCards;
}

function card(product) {
    return `
        <div class="card">
            <div class="color-list">
            ${colors(product.colors)}
            </div>
            <div class="img">
                <img src="${product.image}" alt="${product.fa_name}" width="206px" height="206px"/>
            </div>
            <p>${product.fa_name}</p>

            <svg xmlns="http://www.w3.org/2000/svg" width="16px" height="16px" viewBox="0 0 16 16" fill="#f1c21b">
            <path d="M9.00001 0H7.00001L5.51292 4.57681L0.700554 4.57682L0.0825195 6.47893L3.97581 9.30756L2.48873 13.8843L4.10677 15.0599L8.00002 12.2313L11.8933 15.0599L13.5113 13.8843L12.0242 9.30754L15.9175 6.47892L15.2994 4.57681L10.4871 4.57681L9.00001 0Z" fill="#f1c21b"/>
            </svg>${product.rate}
            <div class="discount-price">
                ${product.discount > 0 ? `<span class="discount">${product.discount}%</span>` : ""}            
                <div class="price">
                    ${product.discount > 0 ? `<span>${product.final_price.toLocaleString()} تومان</span>` : ""}
                    <span style="${product.discount > 0 && "text-decoration:line-through"}">${product.price.toLocaleString()} تومان</span>            
                </div>
            </div>
        </div>
    `;
}

function colors(productColors) {
    var colorText = "";
    for (var i = 0; i < productColors.length; i++) {
        colorText += `
            <div style="background-color: ${productColors[i]}" class="color"></div>
        `;
    }
    return colorText;
}

printProduct();
