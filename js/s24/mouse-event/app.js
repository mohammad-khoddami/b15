// function handleEnter(e) {
//     console.log("enter", e);
// }

// function handleLeave(e) {
//     console.log("leave", e);
// }

var cat = document.getElementById("cat");

function handleEnter() {
    // cat.style.display = "block";
    cat.classList.remove("hide");
    cat.classList.add("show");
}
function handleLeave() {
    // cat.style.display = "none";
    cat.classList.remove("show");
    cat.classList.add("hide");
}
