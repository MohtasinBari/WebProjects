// true = 24-hour clock, false = 12-hour clock
var is24Hour = true;

// Add a zero in front of small numbers (5 becomes 05)
function addZero(number) {
    if (number < 10) {
        return "0" + number;
    }
    return number;
}

function showTime() {
    // Get the current time
    var now = new Date();
    var hours = now.getHours();
    var minutes = now.getMinutes();
    var seconds = now.getSeconds();
    var ampm = "";

    // Change to 12-hour format if needed
    if (is24Hour == false) {
        if (hours >= 12) {
            ampm = " PM";
        } else {
            ampm = " AM";
        }
        hours = hours % 12;
        if (hours == 0) {
            hours = 12;
        }
    }

    // Show the time and the date on the page
    document.getElementById("time").innerHTML = addZero(hours) + ":" + addZero(minutes) + ":" + addZero(seconds) + ampm;
    document.getElementById("date").innerHTML = now.toDateString();
}

// Runs when the button is clicked
function changeFormat() {
    var button = document.getElementById("formatBtn");

    if (is24Hour == true) {
        is24Hour = false;
        button.innerHTML = "Switch to 24-hour";
    } else {
        is24Hour = true;
        button.innerHTML = "Switch to 12-hour";
    }
    showTime();
}

// Show the time now, then update it every 1 second
showTime();
setInterval(showTime, 1000);
