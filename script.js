function showMessage() {
    let name = document.getElementById("username").value;
    let output = document.getElementById("result");

    if (name === "") {
        output.innerHTML = "Please enter your name.";
    } else {
        output.innerHTML = "Hello " + name + "! Thank you for visiting my website.";
    }
}