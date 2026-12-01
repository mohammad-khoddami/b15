const orders = [
    {
        id: 101,
        customer: {
            firstName: "James",
            lastName: "Smith",
            address: {
                city: "New York",
                country: "USA",
                street: "5th Avenue",
            },
        },
        product: {
            name: "Laptop",
            category: "Electronics",
            brand: "Dell",
            price: 1000,
            color: "Silver",
            inStock: true,
        },
        quantity: 2,
        status: "paid",
    },
    {
        id: 102,
        customer: {
            firstName: "Emily",
            lastName: "Johnson",
            address: {
                city: "Chicago",
                country: "USA",
                street: "Michigan Avenue",
            },
        },
        product: {
            name: "Mouse",
            category: "Accessories",
            brand: "Logitech",
            price: 50,
            color: "Black",
            inStock: true,
        },
        quantity: 3,
        status: "pending",
    },
    {
        id: 103,
        customer: {
            firstName: "Michael",
            lastName: "Brown",
            address: {
                city: "London",
                country: "UK",
                street: "Oxford Street",
            },
        },
        product: {
            name: "Monitor",
            category: "Electronics",
            brand: "Samsung",
            price: 300,
            color: "Black",
            inStock: true,
        },
        quantity: 1,
        status: "paid",
    },
    {
        id: 104,
        customer: {
            firstName: "Olivia",
            lastName: "Davis",
            address: {
                city: "Los Angeles",
                country: "USA",
                street: "Sunset Boulevard",
            },
        },
        product: {
            name: "Keyboard",
            category: "Accessories",
            brand: "Corsair",
            price: 80,
            color: "White",
            inStock: true,
        },
        quantity: 2,
        status: "paid",
    },
    {
        id: 105,
        customer: {
            firstName: "Daniel",
            lastName: "Wilson",
            address: {
                city: "Toronto",
                country: "Canada",
                street: "Queen Street",
            },
        },
        product: {
            name: "Headphones",
            category: "Audio",
            brand: "Sony",
            price: 120,
            color: "Black",
            inStock: true,
        },
        quantity: 1,
        status: "pending",
    },
    {
        id: 106,
        customer: {
            firstName: "Sophia",
            lastName: "Taylor",
            address: {
                city: "Boston",
                country: "USA",
                street: "Boylston Street",
            },
        },
        product: {
            name: "iPhone",
            category: "Smartphones",
            brand: "Apple",
            price: 900,
            color: "Blue",
            inStock: true,
        },
        quantity: 1,
        status: "paid",
    },
    {
        id: 107,
        customer: {
            firstName: "William",
            lastName: "Anderson",
            address: {
                city: "Houston",
                country: "USA",
                street: "Main Street",
            },
        },
        product: {
            name: "Webcam",
            category: "Accessories",
            brand: "Logitech",
            price: 150,
            color: "Black",
            inStock: false,
        },
        quantity: 2,
        status: "paid",
    },
    {
        id: 108,
        customer: {
            firstName: "Ava",
            lastName: "Thomas",
            address: {
                city: "Manchester",
                country: "UK",
                street: "Market Street",
            },
        },
        product: {
            name: "Tablet",
            category: "Electronics",
            brand: "Samsung",
            price: 500,
            color: "Gray",
            inStock: true,
        },
        quantity: 1,
        status: "pending",
    },
    {
        id: 109,
        customer: {
            firstName: "Benjamin",
            lastName: "Jackson",
            address: {
                city: "Seattle",
                country: "USA",
                street: "Pine Street",
            },
        },
        product: {
            name: "Smartwatch",
            category: "Wearables",
            brand: "Apple",
            price: 250,
            color: "Black",
            inStock: true,
        },
        quantity: 3,
        status: "paid",
    },
    {
        id: 110,
        customer: {
            firstName: "Isabella",
            lastName: "White",
            address: {
                city: "Miami",
                country: "USA",
                street: "Ocean Drive",
            },
        },
        product: {
            name: "Gaming Chair",
            category: "Furniture",
            brand: "Razer",
            price: 350,
            color: "Red",
            inStock: true,
        },
        quantity: 1,
        status: "paid",
    },
];

//1.
for (var i = 0; i < orders.length; i++) {
    var fn = fullname(
        orders[i].customer.firstName,
        orders[i].customer.lastName,
    );
    console.log(fn);
}

//2.
for (var i = 0; i < orders.length; i++) {
    if (orders[i].customer.address.country === "USA") {
        var fn = fullname(
            orders[i].customer.firstName,
            orders[i].customer.lastName,
        );
        console.log(fn);
    }
}

function fullname(a, b) {
    return `${a} ${b}`;
}

//3.
// for (var i = 0; i < orders.length; i++) {
//     if (orders[i].status === "paid") {
//         console.log(
//             `${orders[i].customer.firstName} ${orders[i].customer.lastName} ${orders[i].customer.address.country}`,
//         );
//     }
// }

//4.
// for (var i = 0; i < orders.length; i++) {
//     if (!orders[i].product.inStock) {
//         console.log(`${orders[i].product.name}`);
//     }
// }

// 5:
// for (var i = 0; i < orders.length; i++) {
//     if (orders[i].status === "paid") {
//         console.log(
//             `${orders[i].product.name}: ${orders[i].product.price * orders[i].quantity}`,
//         );
//     }
// }

//7:
// var max = null;
// var obj = null;
// for (var i = 0; i < orders.length; i++) {
//     var totalPrice = orders[i].product.price * orders[i].quantity;
//     if (max === null || max < totalPrice) {
//         max = totalPrice;
//         obj = orders[i];
//     }
// }
// console.log(obj);
