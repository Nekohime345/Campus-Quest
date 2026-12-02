const questions = [
    // Easy Questions
    {
        question: "What is the primary focus of hospitality management?",
        options: {
            A: "Improving financial performance",
            B: "Enhancing guest experiences",
            C: "Managing natural resources",
            D: "Designing residential buildings"
        },
        correct: "B"
    },
    {
        question: "What does the acronym 'F&B' stand for in the hospitality industry?",
        options: {
            A: "Food and Beverage",
            B: "Finance and Budget",
            C: "Facilities and Booking",
            D: "Funds and Business"
        },
        correct: "A"
    },
    {
        question: "Which skill is essential for successful hotel management?",
        options: {
            A: "Accounting",
            B: "Customer service",
            C: "Data analysis",
            D: "Mechanical engineering"
        },
        correct: "B"
    },
    {
        question: "What does 'check-in' refer to in hotel operations?",
        options: {
            A: "The process of paying for a service",
            B: "The process of guests arriving and registering",
            C: "The process of making reservations",
            D: "The process of cleaning rooms"
        },
        correct: "B"
    },
    {
        question: "Which of the following is a key component of food safety?",
        options: {
            A: "Correct portion sizes",
            B: "Employee uniforms",
            C: "Proper food storage",
            D: "Restaurant ambiance"
        },
        correct: "C"
    },
    {
        question: "What is the purpose of customer satisfaction surveys in hospitality management?",
        options: {
            A: "To reduce the number of employees",
            B: "To improve service quality",
            C: "To increase prices",
            D: "To limit guest interactions"
        },
        correct: "B"
    },
    {
        question: "Who is typically responsible for managing hotel operations on a day-to-day basis?",
        options: {
            A: "General manager",
            B: "Chef",
            C: "Accountant",
            D: "Housekeeping supervisor"
        },
        correct: "A"
    },
    {
        question: "What is the main goal of event planning in the hospitality industry?",
        options: {
            A: "To improve employee skills",
            B: "To maximize event costs",
            C: "To create memorable experiences for clients",
            D: "To reduce customer interaction"
        },
        correct: "C"
    },
    {
        question: "Which technology is commonly used in hotel management to enhance guest experience?",
        options: {
            A: "Self-service kiosks",
            B: "Thermostats",
            C: "Digital cameras",
            D: "Smartphones"
        },
        correct: "A"
    },
    {
        question: "What does the term 'hospitality' refer to?",
        options: {
            A: "The management of travel logistics",
            B: "The relationship between guests and hosts",
            C: "The process of cleaning and maintenance",
            D: "The management of natural resources"
        },
        correct: "B"
    },

    // Hard Questions
    {
        question: "What is the primary focus of sustainable tourism?",
        options: {
            A: "Maximizing profits",
            B: "Protecting the environment while supporting local economies",
            C: "Minimizing employee training costs",
            D: "Increasing tourism capacity"
        },
        correct: "B"
    },
    {
        question: "What is the main purpose of revenue management in hospitality?",
        options: {
            A: "To reduce customer complaints",
            B: "To optimize pricing and occupancy rates",
            C: "To ensure high employee satisfaction",
            D: "To enhance social media presence"
        },
        correct: "B"
    },
    {
        question: "What is the role of a concierge in a hotel?",
        options: {
            A: "Managing reservations",
            B: "Providing guest services and information",
            C: "Maintaining the kitchen",
            D: "Overseeing the cleaning staff"
        },
        correct: "B"
    },
    {
        question: "Which of the following is a core component of event management?",
        options: {
            A: "Menu planning",
            B: "Menu pricing",
            C: "Budgeting and planning",
            D: "Food preparation"
        },
        correct: "C"
    },
    {
        question: "What does the 'star rating' system for hotels typically measure?",
        options: {
            A: "The price of hotel rooms",
            B: "The quality of facilities and services",
            C: "Guest satisfaction rates",
            D: "Hotel employee performance"
        },
        correct: "B"
    },
    {
        question: "What is the primary focus of a hotel's marketing department?",
        options: {
            A: "Employee training",
            B: "Guest acquisition and retention",
            C: "Kitchen operations",
            D: "Hotel maintenance"
        },
        correct: "B"
    },
    {
        question: "What is the role of a food and beverage manager in a hotel?",
        options: {
            A: "Overseeing housekeeping operations",
            B: "Planning and controlling the food and drink services",
            C: "Managing guest reservations",
            D: "Coordinating events and conferences"
        },
        correct: "B"
    },
    {
        question: "What is a key challenge faced by hotels in high tourist seasons?",
        options: {
            A: "Maintaining consistent guest services",
            B: "Reducing prices",
            C: "Increasing staff turnover",
            D: "Minimizing environmental impact"
        },
        correct: "A"
    },
    {
        question: "Which financial metric is most commonly used to measure a hotel's profitability?",
        options: {
            A: "Return on Investment (ROI)",
            B: "Profit per Available Room (RevPAR)",
            C: "Cost of Goods Sold (COGS)",
            D: "Gross Profit Margin"
        },
        correct: "B"
    },
    {
        question: "What is the concept of 'total guest experience' in hospitality management?",
        options: {
            A: "Focusing only on guest satisfaction surveys",
            B: "Providing excellent service from booking to departure, including accommodations and amenities",
            C: "Maximizing revenue per guest",
            D: "Reducing the time guests spend in the hotel"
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
    const quizName = "BSHM";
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
    const quizName = "BSHM";
    const resultsUrl = `/scorebshm.html?quiz=${quizName}&score=${score}&correct=${correctAnswers}&wrong=${incorrectAnswers}`;
    window.location.href = resultsUrl;
}

function showScoreboard() {
    const accuracy = ((correctAnswers / (correctAnswers + incorrectAnswers)) * 100).toFixed(2);
    alert(`Quiz Complete! Score: ${score}, Accuracy: ${accuracy}%`);
    submitScore();
}