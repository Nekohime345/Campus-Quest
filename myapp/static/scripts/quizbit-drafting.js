const questions = [
    // Easy Questions
    {
        question: "What is the main purpose of technical drafting?",
        options: {
            A: "To create precise engineering designs",
            B: "To make decorative art",
            C: "To program computers",
            D: "To manage data"
        },
        correct: "A"
    },
    {
        question: "Which tool is commonly used to draw circles in drafting?",
        options: {
            A: "Compass",
            B: "T-square",
            C: "Protractor",
            D: "Ruler"
        },
        correct: "A"
    },
    {
        question: "What does 'CAD' stand for?",
        options: {
            A: "Computer-Aided Design",
            B: "Computer-Aided Drafting",
            C: "Construction And Design",
            D: "Centralized Architecture Design"
        },
        correct: "A"
    },
    {
        question: "Which drawing view shows the top of an object?",
        options: {
            A: "Plan view",
            B: "Elevation view",
            C: "Perspective view",
            D: "Sectional view"
        },
        correct: "A"
    },
    {
        question: "What is a protractor used for?",
        options: {
            A: "Drawing circles",
            B: "Measuring angles",
            C: "Drawing straight lines",
            D: "Cutting shapes"
        },
        correct: "B"
    },
    {
        question: "Which type of line represents hidden parts in a technical drawing?",
        options: {
            A: "Solid line",
            B: "Dashed line",
            C: "Thick line",
            D: "Centerline"
        },
        correct: "B"
    },
    {
        question: "What is the purpose of dimension lines?",
        options: {
            A: "To provide measurements",
            B: "To define boundaries",
            C: "To show hidden edges",
            D: "To add color"
        },
        correct: "A"
    },
    {
        question: "What is a T-square primarily used for?",
        options: {
            A: "Measuring angles",
            B: "Drawing parallel lines",
            C: "Creating circles",
            D: "Cutting paper"
        },
        correct: "B"
    },
    {
        question: "What is the first step in creating a CAD model?",
        options: {
            A: "Sketching a 2D outline",
            B: "Adding colors",
            C: "Rotating the shape",
            D: "Printing the design"
        },
        correct: "A"
    },
    {
        question: "What does 'orthographic projection' mean?",
        options: {
            A: "Viewing an object from a single angle",
            B: "Using multiple 2D views to represent a 3D object",
            C: "A 3D rotating view",
            D: "A single front view only"
        },
        correct: "B"
    },

    // Hard Questions
    {
        question: "In CAD, what is the purpose of the 'extrude' function?",
        options: {
            A: "To create a 3D model from a 2D sketch",
            B: "To draw straight lines",
            C: "To delete parts of a drawing",
            D: "To measure dimensions"
        },
        correct: "A"
    },
    {
        question: "Which type of projection provides a realistic 3D view of an object?",
        options: {
            A: "Orthographic projection",
            B: "Isometric projection",
            C: "Perspective projection",
            D: "Plan projection"
        },
        correct: "C"
    },
    {
        question: "Which CAD command is used to replicate an object along a path?",
        options: {
            A: "Array",
            B: "Copy",
            C: "Mirror",
            D: "Scale"
        },
        correct: "A"
    },
    {
        question: "What is the purpose of a sectional view?",
        options: {
            A: "To show internal features",
            B: "To show the top view",
            C: "To provide a 3D view",
            D: "To display only the front side"
        },
        correct: "A"
    },
    {
        question: "What does a centerline indicate in a drawing?",
        options: {
            A: "The boundary of the object",
            B: "The central axis or symmetry",
            C: "Hidden details",
            D: "Dimensions"
        },
        correct: "B"
    },
    {
        question: "Which scale would most likely be used for a house plan?",
        options: {
            A: "1:1",
            B: "1:50",
            C: "1:1000",
            D: "1:10"
        },
        correct: "B"
    },
    {
        question: "What does BIM stand for in drafting?",
        options: {
            A: "Building Information Modeling",
            B: "Blueprints In Motion",
            C: "Basic Imaging Model",
            D: "Building Installation Map"
        },
        correct: "A"
    },
    {
        question: "Which tool in CAD is used for trimming intersecting lines?",
        options: {
            A: "Trim",
            B: "Erase",
            C: "Cut",
            D: "Offset"
        },
        correct: "A"
    },
    {
        question: "What does the 'mirror' command do in CAD software?",
        options: {
            A: "Deletes selected lines",
            B: "Replicates an object along an axis",
            C: "Applies texture",
            D: "Scales an object down"
        },
        correct: "B"
    },
    {
        question: "Which line type indicates an object's center of symmetry?",
        options: {
            A: "Dashed line",
            B: "Continuous line",
            C: "Centerline",
            D: "Outline"
        },
        correct: "C"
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
    const quizName = "BIT-D";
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
    const quizName = "BIT-D";
    const resultsUrl = `/scorebitd.html?quiz=${quizName}&score=${score}&correct=${correctAnswers}&wrong=${incorrectAnswers}`;
    window.location.href = resultsUrl;
}

function showScoreboard() {
    const accuracy = ((correctAnswers / (correctAnswers + incorrectAnswers)) * 100).toFixed(2);
    alert(`Quiz Complete! Score: ${score}, Accuracy: ${accuracy}%`);
    submitScore();
}
