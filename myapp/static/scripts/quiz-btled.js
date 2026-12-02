const questions = [
    // Easy Questions
    {
        question: "In the BTLED program, which subject area involves skills like sewing, garment design, and clothing construction?",
        options: {
            A: "Industrial Arts",
            B: "Entrepreneurship",
            C: "Home Economics",
            D: "Agriculture"
        },
        correct: "C"
    },
    {
        question: "What is the primary goal of Technology and Livelihood Education?",
        options: {
            A: "To promote sportsmanship",
            B: "To provide skills for livelihood opportunities",
            C: "To encourage political awareness",
            D: "To enhance language proficiency"
        },
        correct: "B"
    },
    {
        question: "Which of the following is NOT a common ingredient in baking bread?",
        options: {
            A: "Yeast",
            B: "Flour",
            C: "Pepper",
            D: "Sugar"
        },
        correct: "C"
    },
    {
        question: "Which is the best description of entrepreneurship?",
        options: {
            A: "Creating new inventions",
            B: "Managing public resources",
            C: "Studying the history of trade",
            D: "Operating a business for profit"
        },
        correct: "D"
    },
    {
        question: "What is the importance of the Food Pyramid?",
        options: {
            A: "To measure food portions",
            B: "To ensure balanced nutrition",
            C: "To organize food in the kitchen",
            D: "To classify food by color"
        },
        correct: "B"
    },
    {
        question: "Which type of business organization has only one owner?",
        options: {
            A: "Corporation",
            B: "Partnership",
            C: "Sole proprietorship",
            D: "Cooperative"
        },
        correct: "C"
    },
    {
        question: "What is the main purpose of crop rotation in agriculture?",
        options: {
            A: "To use more pesticides",
            B: "To preserve soil fertility",
            C: "To avoid planting in rows",
            D: "To increase water consumption"
        },
        correct: "B"
    },
    {
        question: "Which of the following software is commonly used for spreadsheet management?",
        options: {
            A: "Photoshop",
            B: "Excel",
            C: "PowerPoint",
            D: "Word"
        },
        correct: "B"
    },
    {
        question: "What do we call the art of preparing, cooking, and presenting food?",
        options: {
            A: "Culinary arts",
            B: "Pottery",
            C: "Floriculture",
            D: "Agriculture"
        },
        correct: "A"
    },
    {
        question: "Which of the following is an important skill in sewing?",
        options: {
            A: "Welding",
            B: "Cutting fabric",
            C: "Mixing paints",
            D: "Using a calculator"
        },
        correct: "B"
    },
    // Hard Questions
    {
        question: "In computer science, what does “CPU” stand for?",
        options: {
            A: "Central Processing Unit",
            B: "Computer Power Unit",
            C: "Central Power Unit",
            D: "Computer Processing Unit"
        },
        correct: "C"
    },
    {
        question: "What sewing tool is used to remove stitches?",
        options: {
            A: "Needle",
            B: "Thimble",
            C: "Seam ripper",
            D: "Scissors"
        },
        correct: "C"
    },
    {
        question: "Which of the following is the term for a short-term loan typically used to fund day-to-day business operations?",
        options: {
            A: "Equity loan",
            B: "Line of credit",
            C: "Term loan",
            D: "Mortgage"
        },
        correct: "B"
    },
    {
        question: "What is vermiculture?",
        options: {
            A: "A method of soil fertilization using synthetic fertilizers",
            B: "The cultivation of earthworms for composting",
            C: "A technique of pest control using vermin",
            D: "The cultivation of earthworms for composting"
        },
        correct: "D"
    },
    {
        question: "In project management, what is a Gantt chart primarily used for?",
        options: {
            A: "Budget allocation",
            B: "Special Education",
            C: "Scheduling project tasks and timelines",
            D: "Assessing team performance"
        },
        correct: "C"
    },
    {
        question: "Which subject in BTLED covers sustainable farming practices and environmental responsibility?",
        options: {
            A: "Home Economicss",
            B: "Agriculture",
            C: "Industrial Arts",
            D: "ICT"
        },
        correct: "B"
    },
    {
        question: "Which BTLED lesson includes understanding the basics of planting, soil health, and crop management?",
        options: {
            A: "Entrepreneurship",
            B: "Industrial Arts",
            C: "Agriculture",
            D: "Educational Psychology"
        },
        correct: "C"
    },
    {
        question: "Which of the following is a key feature of a cooperative business structure?",
        options: {
            A: "Ownership by shareholders",
            B: "Limited profit distribution",
            C: "Sole ownership",
            D: "Equal voting rights for members"
        },
        correct: "D"
    },
    {
        question: "In financial statements, where would you find a company’s assets and liabilities?",
        options: {
            A: "Income Statement",
            B: "Balance Sheet",
            C: "Cash Flow Statement",
            D: " Budget Report"
        },
        correct: "B"
    },
    {
        question: "Which field practicum or experience is commonly required in BTLED programs to prepare students for real-life teaching?",
        options: {
            A: "Online Learning",
            B: "Thesis Writing",
            C: "Practice Teaching",
            D: "Exam Preparation"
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
    const quizName = "BTLED";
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
    const quizName = "BTLED";
    const resultsUrl = `/scorebtled.html?quiz=${quizName}&score=${score}&correct=${correctAnswers}&wrong=${incorrectAnswers}`;
    window.location.href = resultsUrl;
}

function showScoreboard() {
    const accuracy = ((correctAnswers / (correctAnswers + incorrectAnswers)) * 100).toFixed(2);
    alert(`Quiz Complete! Score: ${score}, Accuracy: ${accuracy}%`);
    submitScore();
}
