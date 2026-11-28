function generatePassword() {
    // Get the values from the form
    var length = document.getElementById("length").value;
    var useNumbers = document.getElementById("numbers").checked;
    var useSymbols = document.getElementById("symbols").checked;

    // Get the places where we show the error and the message
    var errorBox = document.getElementById("error");
    document.getElementById("result").innerHTML = "";
    errorBox.innerHTML = "";

    // Check the length
    if (length < 6 || length > 30) {
        errorBox.innerHTML = "Length must be between 6 and 30.";
        return;
    }

    // The characters we can choose from
    var characters = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

    if (useNumbers == true) {
        characters = characters + "0123456789";
    }
    if (useSymbols == true) {
        characters = characters + "@#$%&*!?";
    }

    // Pick random characters one by one
    var password = "";
    for (var i = 0; i < length; i++) {
        var randomNumber = Math.floor(Math.random() * characters.length);
        password = password + characters.charAt(randomNumber);
    }

    document.getElementById("password").value = password;
}

function copyPassword() {
    var password = document.getElementById("password").value;

    if (password == "") {
        document.getElementById("error").innerHTML = "Generate a password first.";
        return;
    }

    navigator.clipboard.writeText(password);
    document.getElementById("error").innerHTML = "";
    document.getElementById("result").innerHTML = "Copied!";
}
