import getuser from "./fetch.js";

let startBtn = document.getElementById("startBtn");
let hide = document.getElementById("hide");

let score = 0;
let currentQuestion = 0;
let answered = false;

let div;
let div1;
let div2;
let restartBtn;

let questions = [];

window.addEventListener("load", async () => {
    try {
        questions = await getuser();
    } catch (error) {
        console.error("Unable to load questions:", error);
    }
});

function displayingQuestion() {

    if (!questions[currentQuestion]) {
        console.log("Question not available!");
        return;
    }

    if (!div) {
        div = document.createElement("div");
    }

    const progress = ((currentQuestion + 1) / questions.length) * 100;

    div.innerHTML = `
        <div class="min-h-screen bg-gradient-to-br from-green-500 via-emerald-700 to-slate-950 flex justify-center items-center p-4">

            <div class="w-full max-w-2xl bg-white rounded-2xl shadow-2xl p-6 sm:p-8">

                <!-- Header -->

                <div class="flex justify-between items-center mb-5">

                    <p class="text-sm font-bold text-emerald-700">
                        QUESTION ${currentQuestion + 1} / ${questions.length}
                    </p>

                    <p class="text-sm font-bold text-slate-700">
                        SCORE: ${score}
                    </p>

                </div>

                <!-- Progress Bar -->

                <div class="w-full bg-gray-200 rounded-full h-2 mb-8">

                    <div class="bg-emerald-500 h-2 rounded-full transition-all duration-500"
                    style="width: ${progress}%">
                    </div>

                </div>

                <!-- Question -->

                <h2 class="text-xl sm:text-2xl font-bold text-slate-800 text-center mb-8">
                    ${currentQuestion + 1}. ${questions[currentQuestion].question}
                </h2>

                <!-- Options -->

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">

                    ${questions[currentQuestion].options.map((option, index) => `
                        <button class="answer-btn w-full border-2 border-slate-200 bg-slate-50 text-slate-800 font-semibold rounded-xl p-4 text-left hover:bg-emerald-100 hover:border-emerald-500 transition duration-200 cursor-pointer">

                            <span class="text-emerald-700 font-bold mr-2">
                                ${String.fromCharCode(65 + index)}.
                            </span>

                            ${option}

                        </button>
                    `).join("")}

                </div>
                <div id="feedback" class="mt-6"></div>
            </div>

        </div>
    `;

    document.body.appendChild(div);
}


function next() {

    let next_btn = document.getElementById("next_btn");

    next_btn.addEventListener("click", () => {

        if (currentQuestion < questions.length - 1) {

            currentQuestion++;
            answered = false;

            div1.remove();

            displayingQuestion();

        } else {

            div.remove();
            div1.remove();

            div2 = document.createElement("div");

            div2.innerHTML = `
                <div class="min-h-screen bg-gradient-to-br from-green-500 via-emerald-700 to-slate-950 flex justify-center items-center p-4">

                    <div class="bg-white w-full max-w-md rounded-2xl shadow-2xl p-8 text-center">

                        <h1 class="text-3xl font-bold text-emerald-700 mb-4">
                            Quiz Completed!
                        </h1>

                        <p class="text-slate-600 text-lg mb-3">
                            Great job completing the quiz!
                        </p>

                        <p class="text-2xl font-bold text-slate-800 mb-2">
                            ${score} / ${questions.length}
                        </p>

                        <p class="text-slate-500 mb-6">
                            Your final score
                        </p>

                        <button id="restart"
                        class="bg-emerald-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-emerald-700 transition cursor-pointer">

                            Restart Quiz

                        </button>

                    </div>

                </div>
            `;

            document.body.appendChild(div2);

            restart();
        }

    });

}


function restart() {

    restartBtn = document.getElementById("restart");

    restartBtn.addEventListener("click", () => {

        currentQuestion = 0;
        answered = false;
        score = 0;

        div2.remove();

        displayingQuestion();

    });

}


startBtn.addEventListener("click", () => {

    if (questions.length === 0) {
        console.log("Questions are still loading!");
        return;
    }

    hide.remove();

    displayingQuestion();

    div.addEventListener("click", (event) => {

        const button = event.target.closest(".answer-btn");

        if (!button || answered) return;

        answered = true;

        // Prevent selecting another answer

        const allButtons = div.querySelectorAll(".answer-btn");

        allButtons.forEach(btn => {
            btn.disabled = true;
            btn.classList.remove("hover:bg-emerald-100", "cursor-pointer");
        });

        const correctAnswer = questions[currentQuestion].answer;

        div1 = document.createElement("div");

        if (button.textContent.trim().replace(/^[A-D]\.\s*/, "") === correctAnswer) {

            score++;

            button.style.backgroundColor = "#059669";
            button.style.color = "white";
            button.style.borderColor = "#059669";

        div1.innerHTML = `
    <div class="bg-emerald-100 border border-emerald-300 rounded-xl p-5 text-center">

        <p class="text-xl font-bold text-emerald-700 mb-2">
            Correct Answer!
        </p>

        <p class="text-emerald-800">
            Your current score: ${score}
        </p>

        <button id="next_btn"
        class="mt-4 w-full bg-emerald-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-emerald-700 transition cursor-pointer">

            Next Question →

        </button>

    </div>
`;
        } else {

            button.style.backgroundColor = "#dc2626";
            button.style.color = "white";
            button.style.borderColor = "#dc2626";

            div1.innerHTML = `
                <div class="max-w-2xl mx-auto px-4 pb-6">

                    <div class="bg-red-100 border border-red-300 rounded-xl p-5 text-center">

                        <p class="text-xl font-bold text-red-700 mb-2">
                            Wrong Answer!
                        </p>

                        <p class="text-slate-700">
                            Correct answer: ${correctAnswer}
                        </p>

                        <p class="text-slate-700 mt-2">
                            Your current score: ${score}
                        </p>

                        <button id="next_btn"
                        class="mt-4 bg-emerald-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-emerald-700 transition cursor-pointer">

                            Next Question →

                        </button>

                    </div>

                </div>
            `;

        }

       document.getElementById("feedback").appendChild(div1);

        next();

    });

});


