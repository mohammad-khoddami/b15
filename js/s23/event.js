function myClick(e) {
    console.log(e);

    e.target.innerText = "Clicked";
    var text = document.getElementById("text");
    text.innerHTML = "<span>He clieck on me</span>";
}
