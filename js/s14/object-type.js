// object
var human = {
    firstname: "mohammad",
    lastname: "keykhosravi",
    age: 27,
    height: 200,
    address: {
        country: "Iran",
        city: "Isfahan",
        street: "Moshtagh",
    },
    face: {
        eye: {
            color: "yellow",
            size: 12,
            model: "vkmkfn",
        },
    },
};

// console.log(human.firstname);
// console.log(human.lastname);
// console.log(human.age);
// console.log(human.address.street);
// console.log(human.color);

console.log(
    "Mr. " +
        human.firstname +
        " " +
        human.lastname +
        " is living in " +
        human.address.city,
);
