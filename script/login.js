function validateForm() {
    var username = document.getElementById("username").value.trim();
    var password = document.getElementById("password").value;
    var errorMessage = document.getElementById("errorMessage");

    if (username === "" || password === "") {
        errorMessage.textContent = "Username and Password are required.";
        return false;
    }

    errorMessage.textContent = "";
    return true;
}
