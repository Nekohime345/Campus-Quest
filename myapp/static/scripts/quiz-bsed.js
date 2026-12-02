const questions = [
    // Easy Questions
    {
        question: "Which of the following is the first step in solving a linear equation?",
        options: {
            A: "Multiply both sides by a constant.",
            B: "Simplify both sides of the equation.",
            C: "Isolate the variable on one side.",
            D: "Graph the equation."
        },
        correct: "B"
    },
    {
        question: "What does pedagogy refer to in education?",
        options: {
            A: "The method and practice of teaching",
            B: "The study of plants",
            C: "The writing of research papers",
            D: "The science of numbers"
        },
        correct: "A"
    },
    {
        question: "What is the sum of the angles in any triangle?",
        options: {
            A: "90°",
            B: "360°",
            C: "180°",
            D: "30°"
        },
        correct: "C"
    },
    {
        question: "Who is considered the Father of Modern Education for his progressive teaching methods?",
        options: {
            A: "John Dewey",
            B: " Jean Piaget",
            C: "Adam Will",
            D: " Jean Piaget"
        },
        correct: "A"
    },
    {
        question: "In which quadrant is the angle 210°",
        options: {
            A: "First quadrant",
            B: "Second quadrant",
            C: "Third quadrant",
            D: "Fourth quadrant"
        },
        correct: "C"
    },
    {
        question: "What is the solution to the system of equations 2x+3y=7 and 4x-y=5?",
        options: {
            A: "x=2,y=1",
            B: "x=1,y=3",
            C: "x=3,y=2",
            D: "x=-2,y=-2"
        },
        correct: "A"
    },
    {
        question: "The Pythagorean theorem relates the lengths of the sides in which type of triangle?",
        options: {
            A: "Equilateral triangle",
            B: "Right triangle",
            C: "Scalene triangle",
            D: "Acute triangle"
        },
        correct: "B"
    },
    {
        question: "Which of these is NOT typically a component of a lesson plan?",
        options: {
            A: "Objectives",
            B: "Introduction",
            C: "Closing",
            D: "Marketing Strategy"
        },
        correct: "D"
    },
    {
        question: "Which educational philosophy believes that the purpose of education is to develop rational thinking skills?",
        options: {
            A: "Perennialism",
            B: "Essentialism",
            C: "Progressivism",
            D: "Constructivism"
        },
        correct: "B"
    },
    {
        question: "What is formative assessment primarily used for in the classroom?",
        options: {
            A: "To assign final grades",
            B: "To understand the needs of all students, including those with disabilities",
            C: "To provide ongoing feedback and monitor progress",
            D: "To exclude students with learning difficulties"
        },
        correct: "C"
    },
    // Hard Questions
    {
        question: "Which of the following is the slope of the line passing through the points (1,2) and (3,6)?",
        options: {
            A: "0",
            B: "12",
            C: "2",
            D: "4"
        },
        correct: "C"
    },
    {
        question: "Which theory by Lev Vygotsky is often taught in BSED programs to explain how social interaction influences learning?",
        options: {
            A: "Theory of Multiple Intelligences",
            B: "Social Constructivism",
            C: "Behavioral Theory",
            D: "Theory of Evolution"
        },
        correct: "B"
    },
    {
        question: "The function f(x) = x2 is:",
        options: {
            A: "Increasing for all values of x",
            B: "Decreasing for all values of ",
            C: "Decreasing for x < 0 and increasing for x > 0",
            D: "Increasing for x > 0 and decreasing for x < 0"
        },
        correct: "C"
    },
    {
        question: "Which of the following is the correct form of the equation of a line with slope m and y-intercept b?",
        options: {
            A: "y=b + mx + b",
            B: "y=b + mx",
            C: "y=b - mx",
            D: "x=b + my"
        },
        correct: "B"
    },
    {
        question: "Which of the following is a solution to the inequality 3x - 5 >7?",
        options: {
            A: "x > -4",
            B: "x < 4",
            C: "x <- 4",
            D: "x > 4"
        },
        correct: "D"
    },
    {
        question: "What is the value of 5! (5 factorial)?",
        options: {
            A: "110",
            B: "120",
            C: "60n",
            D: "130"
        },
        correct: "B"
    },
    {
        question: "In statistics, what does a correlation coefficient of -1 indicate?",
        options: {
            A: "Perfect positive correlation",
            B: "No correlation",
            C: "Perfect negative correlation",
            D: "A weak correlation"
        },
        correct: "C"
    },
    {
        question: "What is the inverse of the function f x equals 3 x plus 2?",
        options: {
            A: "f inverse x equals x minus 2 over 3",
            B: "f inverse x equals x plus 2 over 3",
            C: "f inverse x equals 3 x minus 2",
            D: "f inverse x equals x over 3 plus 2"
        },
        correct: "A"
    },
    {
        question: "What is the fundamental theorem of algebra?",
        options: {
            A: "Every polynomial equation of degree n has exactly n real roots.",
            B: "Every polynomial equation of degree n has exactly n complex roots.",
            C: "A polynomial can be factored into linear factors over the real numbers.",
            D: "The roots of a polynomial are always rational numbers."
        },
        correct: "B"
    },
    {
        question: "In statistics, what does the standard deviation measure?",
        options: {
            A: "The average of a set of data points.",
            B: "Summative and formative assessments",
            C: "The maximum value in a data set.",
            D: "The spread or dispersion of a set of data points."
        },
        correct: "D"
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
    const quizName = "BSED";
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
    const quizName = "BSED";
    const resultsUrl = `/scorebsed.html?quiz=${quizName}&score=${score}&correct=${correctAnswers}&wrong=${incorrectAnswers}`;
    window.location.href = resultsUrl;
}

function showScoreboard() {
    const accuracy = ((correctAnswers / (correctAnswers + incorrectAnswers)) * 100).toFixed(2);
    alert(`Quiz Complete! Score: ${score}, Accuracy: ${accuracy}%`);
    submitScore();
}