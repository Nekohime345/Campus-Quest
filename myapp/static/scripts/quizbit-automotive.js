
const questions = [
    // Easy Questions
    {
        question: "What is the primary purpose of automotive maintenance?",
        options: {
            A: "To improve vehicle aesthetics",
            B: "To keep the vehicle running efficiently and safely",
            C: "To reduce vehicle cost",
            D: "To enhance fuel consumption only"
        },
        correct: "B"
    },
    {
        question: "Which tool is commonly used to tighten or loosen nuts and bolts in automotive repair?",
        options: {
            A: "Wrench",
            B: "Hammer",
            C: "Screwdriver",
            D: "Pliers"
        },
        correct: "A"
    },
    {
        question: "What does 'RPM' stand for in automotive terms?",
        options: {
            A: "Rate Per Minute",
            B: "Rounds Per Mile",
            C: "Revolutions Per Minute",
            D: "Resistance Per Millisecond"
        },
        correct: "C"
    },
    {
        question: "Which part of the car is primarily responsible for reducing engine friction?",
        options: {
            A: "Radiator",
            B: "Oil",
            C: "Alternator",
            D: "Battery"
        },
        correct: "B"
    },
    {
        question: "What is a torque wrench used for?",
        options: {
            A: "Loosening tight bolts",
            B: "Applying specific force to bolts or nuts",
            C: "Drilling holes",
            D: "Measuring angles"
        },
        correct: "B"
    },
    {
        question: "Which type of engine commonly uses diesel fuel?",
        options: {
            A: "Gasoline engine",
            B: "Diesel engine",
            C: "Hybrid engine",
            D: "Electric motor"
        },
        correct: "B"
    },
    {
        question: "What does the alternator do in a car?",
        options: {
            A: "Starts the engine",
            B: "Charges the battery while the engine runs",
            C: "Powers the headlights directly",
            D: "Increases fuel efficiency"
        },
        correct: "B"
    },
    {
        question: "What is the main function of a car's exhaust system?",
        options: {
            A: "To reduce fuel consumption",
            B: "To remove gases from the engine",
            C: "To lubricate engine parts",
            D: "To store fuel"
        },
        correct: "B"
    },
    {
        question: "What is the purpose of a catalytic converter?",
        options: {
            A: "To cool the engine",
            B: "To reduce harmful emissions",
            C: "To store oil",
            D: "To increase horsepower"
        },
        correct: "B"
    },
    {
        question: "What does 'ABS' stand for in automotive safety?",
        options: {
            A: "Anti-lock Braking System",
            B: "Automatic Brake Support",
            C: "Air Braking System",
            D: "Auxiliary Battery System"
        },
        correct: "A"
    },

    // Hard Questions
    {
        question: "In engine diagnostics, what does an OBD-II scanner do?",
        options: {
            A: "Checks tire pressure",
            B: "Reads error codes from the engine control unit",
            C: "Lubricates engine parts",
            D: "Adjusts fuel injection"
        },
        correct: "B"
    },
    {
        question: "What does the term 'horsepower' measure in an automotive context?",
        options: {
            A: "The weight of a vehicle",
            B: "The efficiency of fuel usage",
            C: "The power output of the engine",
            D: "The mileage of the car"
        },
        correct: "C"
    },
    {
        question: "Which component is responsible for regulating the temperature of the engine?",
        options: {
            A: "Air filter",
            B: "Radiator",
            C: "Alternator",
            D: "Starter motor"
        },
        correct: "B"
    },
    {
        question: "In automotive terms, what is 'turbocharging'?",
        options: {
            A: "Using a smaller engine for better efficiency",
            B: "Increasing engine power by forcing extra air into the combustion chamber",
            C: "Lowering the car for aerodynamics",
            D: "Replacing parts for weight reduction"
        },
        correct: "B"
    },
    {
        question: "What is the purpose of a fuel injector?",
        options: {
            A: "To ignite the fuel",
            B: "To inject fuel into the combustion chamber",
            C: "To cool the engine",
            D: "To monitor oil levels"
        },
        correct: "B"
    },
    {
        question: "Which part of a car's suspension system absorbs shocks?",
        options: {
            A: "Brakes",
            B: "Shock absorbers",
            C: "Fuel tank",
            D: "Transmission"
        },
        correct: "B"
    },
    {
        question: "What does 'ECU' stand for in a vehicle?",
        options: {
            A: "Electric Charging Unit",
            B: "Engine Control Unit",
            C: "Energy Conservation Utility",
            D: "Engine Calibration Unit"
        },
        correct: "B"
    },
    {
        question: "Which type of oil is commonly used in automatic transmissions?",
        options: {
            A: "Engine oil",
            B: "Transmission fluid",
            C: "Brake fluid",
            D: "Coolant"
        },
        correct: "B"
    },
    {
        question: "What does 'AWD' stand for in vehicle mechanics?",
        options: {
            A: "All-Wheel Drive",
            B: "Automatic Wheel Drive",
            C: "Advanced Wheel Device",
            D: "Auto-Wheel Distribution"
        },
        correct: "A"
    },
    {
        question: "What is the function of a timing belt in an engine?",
        options: {
            A: "To supply fuel",
            B: "To synchronize engine valves and pistons",
            C: "To reduce noise",
            D: "To clean the engine"
        },
        correct: "B"
    }
];

let currentQuestionIndex = 0;
let timerInterval;
let score = 0;
let correctAnswers = 0;
let incorrectAnswers = 0;

function loadQuestion() {
    clearInterval(timerInterval);

    if (currentQuestionIndex < questions.length) {
        const currentQuestion = questions[currentQuestionIndex];
        const progressLabel = document.getElementById('question-progress');
        if (progressLabel) {
            progressLabel.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
        }
        const progressTrack = document.getElementById('quiz-progress');
        const progressFill = document.getElementById('quiz-progress-fill');
        if (progressTrack && progressFill) {
            const progressPercent = Math.round(((currentQuestionIndex + 1) / questions.length) * 100);
            progressFill.style.width = `${progressPercent}%`;
            progressTrack.setAttribute('aria-valuenow', String(progressPercent));
        }
        document.querySelectorAll('.option').forEach((option) => {
            option.disabled = false;
            option.classList.remove('is-correct', 'is-incorrect');
        });
        document.getElementById('question').textContent = currentQuestion.question;
        document.getElementById('optionA').textContent = "A. " + currentQuestion.options.A;
        document.getElementById('optionB').textContent = "B. " + currentQuestion.options.B;
        document.getElementById('optionC').textContent = "C. " + currentQuestion.options.C;
        document.getElementById('optionD').textContent = "D. " + currentQuestion.options.D;

        startTimer();
    } else {
        showScoreboard();
    }
}

function startTimer() {
    let timeLeft = 10;
    document.getElementById('timer').textContent = timeLeft;

    timerInterval = setInterval(() => {
        timeLeft--;
        document.getElementById('timer').textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            incorrectAnswers++; // If time runs out, it's considered incorrect
            nextQuestion();
        }
    }, 1000);
}

function selectOption(option) {
    const currentQuestion = questions[currentQuestionIndex];

    if (option === currentQuestion.correct) {
        score += 100; // Assume each correct answer gives 100 points
        correctAnswers++;
    } else {
        incorrectAnswers++;
    }

    nextQuestion();
}

function nextQuestion() {
    currentQuestionIndex++;
    loadQuestion();
}

window.onload = loadQuestion;

// Sound Toggle Functions
function toggleSound() {
    const backgroundMusic = document.getElementById('background-music');
    const soundIcon = document.getElementById('sound-icon');

    if (backgroundMusic.paused) {
        backgroundMusic.play();
        soundIcon.classList.remove('fa-volume-mute');
        soundIcon.classList.add('fa-volume-up');
    } else {
        backgroundMusic.pause();
        soundIcon.classList.remove('fa-volume-up');
        soundIcon.classList.add('fa-volume-mute');
    }
}

function submitScore() {
    const quizName = "BIT-A";
    const csrfToken = document.querySelector('[name=csrfmiddlewaretoken]').value;
    console.log("CSRF Token: ", csrfToken);


    // Ensure score variables are defined and have valid values
    if (typeof score === 'undefined' || typeof correctAnswers === 'undefined' || typeof incorrectAnswers === 'undefined') {
        console.error("Score, correctAnswers, or incorrectAnswers is not defined.");
        alert("Error: Please ensure all quiz data is properly calculated.");
        return;
    }

    // Send the POST request to submit the score
    fetch('/submit_score/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRFToken': csrfToken,
        },
        body: JSON.stringify({
            quiz_name: quizName,
            score: score,
            correct_answers: correctAnswers,
            incorrect_answers: incorrectAnswers,
        }),
    })
    .then((response) => {
        console.log("Received response:", response);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
    })
    .then((data) => {
        console.log("Received data:", data);
        if (data.status === 'success') {
            alert('Score submitted successfully!');
            finishQuiz();
        } else {
            console.error('Submission failed:', data.message || 'Unknown error.');
            alert('Failed to submit score. Reason: ' + (data.message || 'Unknown error.'));
        }
    })
    .catch((error) => {
        console.error('Error during score submission:', error);
        alert('An error occurred while submitting the score.');
    });
}

function finishQuiz() {
    const quizName = "BIT-A";
    const resultsUrl = `/scorebita.html?quiz=${quizName}&score=${score}&correct=${correctAnswers}&wrong=${incorrectAnswers}`;
    window.location.href = resultsUrl;
}

function showScoreboard() {
    const accuracy = ((correctAnswers / (correctAnswers + incorrectAnswers)) * 100).toFixed(2);
    alert(`Quiz Complete! Score: ${score}, Accuracy: ${accuracy}%`);
    submitScore();
}
