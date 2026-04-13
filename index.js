function validate() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "" || pass === "") {
        document.getElementById("message").textContent = "Fields cannot be empty";
    } else {
        document.getElementById("message").textContent = "Login Successful";
    }
}