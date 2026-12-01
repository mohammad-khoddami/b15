var spanCount = document.getElementById("count");
var incBtn = document.getElementById("inc");
var decBtn = document.getElementById("dec");
// var count = Number(spanCount.innerText);
var count = +spanCount.innerText;
changeStyle();

function handleIncrease() {
    count += 1;
    spanCount.innerText = count;
    changeStyle();
}

function handleDecrease() {
    // if (count > 0) {
    //     count -= 1;
    //     spanCount.innerText = count;
    // }
    if (count > 0) {
        count -= 1;
        spanCount.innerText = count;
        changeStyle();
    }
}

function changeStyle() {
    if (count <= 0) {
        decBtn.setAttribute("disabled", true);
    } else {
        decBtn.removeAttribute("disabled");
    }
}
