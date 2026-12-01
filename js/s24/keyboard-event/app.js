// function handleKeyup(e) {
//     console.log(e);
// }

// function handleKeydown(e) {
//     console.log(e);
// }
var text = document.getElementById("text");
function handlechange(e) {
    text.innerText = e.target.value;
}
