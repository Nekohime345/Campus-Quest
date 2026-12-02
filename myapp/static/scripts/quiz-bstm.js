const questions = [
    // Easy Questions
    {
        question: "What is the primary focus of sustainable tourism?",
        options: {
            A: "Maximizing profit",
            B: "Minimizing environmental impact",
            C: "Increasing tourism volume",
            D: "Reducing customer satisfaction"
        },
        correct: "B"
    },
    {
        question: "Which of the following is a key responsibility of a tourism manager?",
        options: {
            A: "Designing public policies",
            B: "Planning and managing travel and tourism experiences",
            C: "Creating technology solutions",
            D: "Managing real estate development"
        },
        correct: "B"
    },
    {
        question: "What is the primary goal of destination marketing?",
        options: {
            A: "To increase the popularity of a destination",
            B: "To reduce travel costs",
            C: "To improve hotel management",
            D: "To decrease visitor numbers"
        },
        correct: "A"
    },
    {
        question: "What does 'Eco-tourism' primarily promote?",
        options: {
            A: "Mass tourism",
            B: "Nature conservation and community development",
            C: "Luxury travel",
            D: "Cultural events"
        },
        correct: "B"
    },
    {
        question: "Which chart is often used to plan and track tourism event schedules?",
        options: {
            A: "Pie chart",
            B: "PERT chart",
            C: "Gantt chart",
            D: "Bar chart"
        },
        correct: "C"
    },
    {
        question: "What is the main focus of hospitality management within the tourism industry?",
        options: {
            A: "Maximizing resource utilization",
            B: "Ensuring customer satisfaction and efficient service",
            C: "Developing new marketing strategies",
            D: "Reducing tourism taxes"
        },
        correct: "B"
    },
    {
        question: "Who is considered a key figure in the development of modern tourism?",
        options: {
            A: "Marco Polo",
            B: "Thomas Cook",
            C: "Henry Ford",
            D: "John D. Rockefeller"
        },
        correct: "B"
    },
    {
        question: "What does the '4Ps' of marketing in tourism stand for?",
        options: {
            A: "Product, Price, Place, Promotion",
            B: "Price, Process, People, Place",
            C: "Publicity, Promotion, Price, Product",
            D: "Place, Product, Promotion, People"
        },
        correct: "A"
    },
    {
        question: "Which of these is most commonly used for analyzing customer preferences in tourism?",
        options: {
            A: "Customer surveys and feedback",
            B: "Financial reports",
            C: "Employee performance evaluations",
            D: "Production schedules"
        },
        correct: "A"
    },
    {
        question: "What is the goal of 'Cultural Tourism'?",
        options: {
            A: "To explore and preserve cultural heritage",
            B: "To maximize revenue from events",
            C: "To develop new entertainment complexes",
            D: "To reduce environmental impacts"
        },
        correct: "A"
    },

    // Hard Questions
    {
        question: "What is the primary focus of tourism risk management?",
        options: {
            A: "Cost reduction in travel operations",
            B: "Minimizing potential risks related to safety and security",
            C: "Increasing the number of tourists",
            D: "Developing new technologies for tourism"
        },
        correct: "B"
    },
    {
        question: "Which formula is commonly used to calculate occupancy rates in hospitality management?",
        options: {
            A: "Total rooms sold / Total rooms available",
            B: "Total revenue / Total rooms available",
            C: "Total visitors / Total attractions",
            D: "Total rooms available / Total rooms sold"
        },
        correct: "A"
    },
    {
        question: "What is the primary goal of Destination Management Organizations (DMOs)?",
        options: {
            A: "To manage the flow of tourists in a region",
            B: "To maximize tax revenue from tourism",
            C: "To sell tourism-related products",
            D: "To provide transportation services"
        },
        correct: "A"
    },
    {
        question: "Which method is used to assess the economic impact of tourism in a region?",
        options: {
            A: "Economic impact analysis",
            B: "Marketing research",
            C: "Employee satisfaction surveys",
            D: "Customer retention strategies"
        },
        correct: "A"
    },
    {
        question: "What does the term 'Overtourism' refer to?",
        options: {
            A: "A marketing strategy for attracting more tourists",
            B: "An excessive influx of tourists that negatively impacts a destination",
            C: "A trend toward less visited destinations",
            D: "The development of new tourist attractions"
        },
        correct: "B"
    },
    {
        question: "Which law governs the rights and duties of tourism service providers and consumers?",
        options: {
            A: "Tourism Act",
            B: "Consumer Protection Law",
            C: "Hospitality Industry Law",
            D: "Civil Aviation Law"
        },
        correct: "A"
    },
    {
        question: "Which type of tourism focuses on leisure and recreational travel?",
        options: {
            A: "Cultural tourism",
            B: "Adventure tourism",
            C: "Mass tourism",
            D: "Leisure tourism"
        },
        correct: "D"
    },
    {
        question: "Which statistical tool is used to analyze the flow of tourism arrivals over time?",
        options: {
            A: "Trend analysis",
            B: "Control Chart",
            C: "Pareto Diagram",
            D: "Histograms"
        },
        correct: "A"
    },
    {
        question: "What does 'Sustainable Tourism' aim to balance?",
        options: {
            A: "Economic growth and environmental impact",
            B: "Customer service and employee satisfaction",
            C: "Marketing costs and revenue generation",
            D: "Tourist numbers and local culture preservation"
        },
        correct: "A"
    },
    {
        question: "What is the primary purpose of travel agencies in the tourism industry?",
        options: {
            A: "To provide transportation services only",
            B: "To plan and book travel experiences for clients",
            C: "To manage tourist destinations",
            D: "To conduct research on tourist behavior"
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
    const quizName = "BSTM";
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
    const quizName = "BSTM";
    const resultsUrl = `/scorebstm.html?quiz=${quizName}&score=${score}&correct=${correctAnswers}&wrong=${incorrectAnswers}`;
    window.location.href = resultsUrl;
}

function showScoreboard() {
    const accuracy = ((correctAnswers / (correctAnswers + incorrectAnswers)) * 100).toFixed(2);
    alert(`Quiz Complete! Score: ${score}, Accuracy: ${accuracy}%`);
    submitScore();
}