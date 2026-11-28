function calculate() {
    // Get the values from the form
    var num1 = document.getElementById("num1").value;
    var num2 = document.getElementById("num2").value;
    var operation = document.getElementById("operation").value;

    // Get the places where we show the answer and the error
    var errorBox = document.getElementById("error");
    var resultBox = document.getElementById("result");
    errorBox.innerHTML = "";
    resultBox.innerHTML = "";

    // Check each field one by one
    if (num1 == "" || num2 == "") {
        errorBox.innerHTML = "Please enter both numbers.";
        return;
    }

    // Change the text into real numbers
    num1 = Number(num1);
    num2 = Number(num2);
    var answer = 0;

    if (operation == "+") {
        answer = num1 + num2;
    } else if (operation == "-") {
        answer = num1 - num2;
    } else if (operation == "*") {
        answer = num1 * num2;
    } else if (operation == "/") {
        if (num2 == 0) {
            errorBox.innerHTML = "You cannot divide by zero.";
            return;
        }
        answer = num1 / num2;
    }

    resultBox.innerHTML = "Answer: " + answer;
}
