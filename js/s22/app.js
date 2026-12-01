// var a = document.getElementsByTagName("body");
// a[0].innerHTML = "<h1>This is Heading</h1>" + a[0].innerHTML;
// // console.log(a);

// var images = document.getElementsByTagName("img");
// images[0].setAttribute("alt", "this is my headphone");
// images[0].setAttribute("src", "./assets/digi.jpg");
// images[0].setAttribute("width", "80px");
// images[0].setAttribute("height", "80px");

// var pTags = document.getElementsByTagName("p");
// pTags[0].setAttribute("class", "text-yellow");
// pTags[1].setAttribute("class", "text-red");

// var el = document.getElementsByClassName("my-h");
// // el[0].setAttribute("class", "my-new-h");
// // el[1].setAttribute("class", "my-font");
// el[1].classList.add("my-font");

// var idH3 = document.getElementById("h3");
// idH3.classList.add("my-font");
// idH3.classList.add("my-h");

var students = [
    { firstName: "mohammad1", lastName: "keykhosravi1" },
    { firstName: "mohammad2", lastName: "keykhosravi2" },
    { firstName: "mohammad3", lastName: "keykhosravi3" },
    { firstName: "mohammad4", lastName: "keykhosravi4" },
    { firstName: "mohammad5", lastName: "keykhosravi5" },
];

var ulTag = document.getElementById("students");
var text = "";
for (var i = 0; i < students.length; i++) {
    text = text + `<li>${students[i].firstName} ${students[i].lastName}</li>`;
    console.log(text);
}
ulTag.innerHTML = text;

var inputName = document.getElementById("name");
console.log(inputName.value);
inputName.setAttribute("value", "nima");

var pTag = document.getElementById("new-p");
pTag.style.color = "#a5e4f2";
pTag.style.backgroundColor = "red";

var user = {
    firstName: "shahrzad",
    lastName: "ashouri",
    age: 20,
    score: 18,
    address: {
        city: "isfahan",
        country: "iran",
        street: "moshtagh",
    },
};

var userCard = document.getElementById("user-card");
userCard.innerHTML = `<h2>${user.firstName.toUpperCase()} ${user.lastName.toUpperCase()}</h2>
<div class="user-data">
<span class="user-score">Score: ${user.score}</span>
<span class="user-address">${user.address.country} - ${user.address.city} - ${user.address.street}</span>
<button class="delete-btn">Delete</button>
</div>
`;
