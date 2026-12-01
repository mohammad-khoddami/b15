async function submitForm(e) {
    e.preventDefault();

    const title = document.getElementById("title").value;
    console.log(title);

    const response = await fetch("https://dummyjson.com/products/add", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            // title: title
            title,
        }),
    });

    if (response.ok) {
        alert("product added successfully");
    }
}
