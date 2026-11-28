# Web Projects

A collection of five beginner-friendly web applications built with **HTML, CSS, and vanilla JavaScript**. No frameworks, libraries, or build tools are needed.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)

## Projects

| Project | Description | Source | Live Demo |
| --- | --- | --- | --- |
| **Calculator** | Basic arithmetic on two numbers | [View code](calculator/) | [Open](https://mohtasinbari.github.io/WebProjects/calculator/calculator.html) |
| **Digital Clock** | Live time and date with 12/24-hour modes | [View code](digital-clock/) | [Open](https://mohtasinbari.github.io/WebProjects/digital-clock/clock.html) |
| **Password Generator** | Random passwords with configurable options | [View code](password-generator/) | [Open](https://mohtasinbari.github.io/WebProjects/password-generator/password.html) |
| **Quiz App** | Five-question quiz on web basics | [View code](quiz-app/) | [Open](https://mohtasinbari.github.io/WebProjects/quiz-app/quiz.html) |
| **To-Do List** | Add, complete, and delete tasks | [View code](todo-list/) | [Open](https://mohtasinbari.github.io/WebProjects/todo-list/todo.html) |

## Features

### Calculator
- Addition, subtraction, multiplication, and division
- Error messages for empty fields and division by zero

### Digital Clock
- Updates every second
- Switches between 24-hour and 12-hour formats
- Shows the current date

### Password Generator
- Password length from 6 to 30 characters
- Optional numbers and symbols
- Copy to clipboard

> **Note:** This is a learning project. It uses `Math.random()`, which is not cryptographically secure, so avoid using the generated passwords for real accounts.

### Quiz App
- Five multiple-choice questions on HTML, CSS, and JavaScript
- Asks you to answer every question before scoring
- Displays your final score out of 5

### To-Do List
- Add new tasks
- Click a task to mark it as done, and click again to undo
- Delete tasks you no longer need

> Tasks are not saved and will disappear when the page is refreshed.

## Getting Started

### Prerequisites
A modern web browser such as Chrome, Firefox, Edge, or Safari.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/MohtasinBari/WebProjects.git
   ```
2. Move into the project folder:
   ```bash
   cd WebProjects
   ```
3. Open any project's `.html` file in your browser, for example `calculator/calculator.html`.

## Project Structure

```text
WebProjects/
├── calculator/
│   ├── calculator.html
│   ├── calculator.css
│   └── calculator.js
├── digital-clock/
│   ├── clock.html
│   ├── clock.css
│   └── clock.js
├── password-generator/
│   ├── password.html
│   ├── password.css
│   └── password.js
├── quiz-app/
│   ├── quiz.html
│   ├── quiz.css
│   └── quiz.js
├── todo-list/
│   ├── todo.html
│   ├── todo.css
│   └── todo.js
└── README.md
```

## Concepts Practiced

- DOM selection and manipulation
- Event handling
- Form input validation
- Conditionals and loops
- Timers with `setInterval()`
- The Clipboard API
- CSS custom properties and Flexbox

## Future Improvements

- [ ] Add a home page that links to all projects
- [ ] Save to-do tasks with `localStorage`
- [ ] Add tasks by pressing the Enter key
- [ ] Use `crypto.getRandomValues()` in the password generator
- [ ] Add more quiz questions and a restart button

## Contributing

Suggestions and improvements are welcome. Fork the repository, create a new branch, commit your changes, and open a pull request.

## Author

**Mohtasin Bari**  
B.Sc. student in Computer Science and Engineering, American International University-Bangladesh (AIUB)  
GitHub: [@MohtasinBari](https://github.com/MohtasinBari)
