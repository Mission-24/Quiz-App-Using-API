#  Quiz Application

An interactive Quiz Application built using **HTML, Tailwind CSS, and JavaScript**. The application fetches random multiple-choice questions from the Open Trivia Database API and allows users to test their knowledge.

## Features

- Fetches quiz questions dynamically using an API.
- Displays multiple-choice questions with four answer options.
- Randomizes the order of answer options.
- Tracks the user's score.
- Provides instant feedback for correct and incorrect answers.
- Prevents multiple answers from being selected for the same question.
- Displays a progress indicator.
- Shows the final score after completing the quiz.
- Allows users to restart the quiz.
- Responsive and interactive user interface.

## Technologies Used

- **HTML5** – Structure of the application.
- **Tailwind CSS** – Styling and responsive UI.
- **JavaScript (ES6+)** – Application logic, DOM manipulation, and event handling.
- **Fetch API** – Fetching questions from an external API.
- **Open Trivia Database API** – Providing quiz questions.

## 📂 Project Structure

```text
Quiz-Application/
│
├── index.html
├── api.js
├── fetch.js
└── README.md
```

## ️ How to Run Locally

1. Clone this repository:

   ```bash
    git clone https://github.com/Mission-24/Quiz-App-Using-API.git 
   ```

2. Open the project folder in VS Code.

3. Install the Live Server extension if you don't already have it.

4. Right-click `index.html` and select **Open with Live Server**.

5. Start playing!

## 🌐 API Used

This project uses the [Open Trivia Database API](https://opentdb.com/) to retrieve multiple-choice quiz questions.

API endpoint:

```text
https://opentdb.com/api.php?amount=10&type=multiple
```

##  What I Learned

Through this project, I practised:

- Working with asynchronous JavaScript using `async/await`.
- Fetching and processing API data.
- Using JavaScript modules and imports/exports.
- DOM manipulation and dynamic HTML generation.
- Event delegation and event handling.
- Managing application state using variables.
- Styling interactive components with Tailwind CSS.

## 🔮 Future Improvements

- Add different quiz categories.
- Add difficulty selection.
- Implement a countdown timer.
- Add a leaderboard.
- Improve the quiz experience with additional animations.

## 👨‍💻 Author

Created as a JavaScript learning project.

**Feedback and suggestions are welcome!**