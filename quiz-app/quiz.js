function checkQuiz() {
    // The correct answers for question 1 to 5
    var answers = ["a", "b", "c", "a", "b"];
    var score = 0;

    // Get the places where we show the error and the result
    var errorBox = document.getElementById("error");
    var resultBox = document.getElementById("result");
    errorBox.innerHTML = "";
    resultBox.innerHTML = "";

    // Check each question one by one
    for (var i = 0; i < 5; i++) {
        var chosen = document.querySelector('input[name="q' + (i + 1) + '"]:checked');

        if (chosen == null) {
            errorBox.innerHTML = "Please answer question " + (i + 1) + ".";
            return;
        }

        if (chosen.value == answers[i]) {
            score = score + 1;
        }
    }

    // Show the final score
    resultBox.innerHTML = "Your score: " + score + " / 5";
}
