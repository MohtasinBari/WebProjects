function addTask() {
    // Get the task text and the places on the page
    var task = document.getElementById("taskInput").value;
    var errorBox = document.getElementById("error");
    var list = document.getElementById("taskList");
    errorBox.innerHTML = "";

    // Check if the box is empty
    if (task == "") {
        errorBox.innerHTML = "Please write a task first.";
        return;
    }

    // Make a new list item
    var li = document.createElement("li");

    // The task text (click it to mark it done)
    var span = document.createElement("span");
    span.textContent = task;
    span.onclick = function () {
        span.classList.toggle("done");
    };

    // The delete button
    var button = document.createElement("button");
    button.textContent = "Delete";
    button.onclick = function () {
        li.remove();
    };

    // Put everything on the page
    li.appendChild(span);
    li.appendChild(button);
    list.appendChild(li);

    // Clear the input box
    document.getElementById("taskInput").value = "";
}
