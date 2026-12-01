var firstnameInput = document.getElementById("firstname");
var lastnameInput = document.getElementById("lastname");
var text = document.getElementById("text");

// var localStorageText = localStorage.getItem("text");
// text.innerText = localStorageText;

var lsFullname = localStorage.getItem("fullname");
// console.log(lsFullname);
var newFullname = JSON.parse(lsFullname);

if (newFullname) {
    text.innerText = `${newFullname.firstname} ${newFullname.lastname}`;
}

function handleSave() {
    text.innerText = `${firstnameInput.value} ${lastnameInput.value}`;

    var fullname = {
        firstname: firstnameInput.value,
        lastname: lastnameInput.value,
    };
    var result = JSON.stringify(fullname);

    console.log(result);
    localStorage.setItem("fullname", result);
}
