var pTag = document.getElementById("desc");
var show = false;

function handleToggle() {
    show = show === true ? false : true;
    // if (show === true) {
    //     show = false;
    // } else {
    //     show = true;
    // }
    if (show === true) {
        pTag.style.display = "block";
    } else {
        pTag.style.display = "none";
    }
}
