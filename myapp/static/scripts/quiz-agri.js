const questions = [
    // Easy Questions
    {
        question: "Which crop is known as the staple food for more than half of the world’s population?",
        options: {
            A: "Wheat",
            B: " Rice",
            C: "Maize",
            D: "Soybean"
        },
        correct: "B"
    },
    {
        question: "What is the process of breeding plants and animals for desired traits?",
        options: {
            A: "Genetic modification",
            B: "Hybridization",
            C: "Selective breeding",
            D: "Cloning"
        },
        correct: "C"
    },
    {
        question: "What is the main nutrient plants need for photosynthesis?",
        options: {
            A: "Nitrogen",
            B: "Phosphorus",
            C: "Potassium",
            D: "Carbon dioxide"
        },
        correct: "D"
    },
    {
        question: "Which of the following is considered a leguminous crop?",
        options: {
            A: "Rice",
            B: "Wheat",
            C: "Beans",
            D: "Maize"
        },
        correct: "C"
    },
    {
        question: "What term describes the study of soil management and crop production?",
        options: {
            A: "Horticulture",
            B: "Agronomy",
            C: "Forestry",
            D: "Apiculture"
        },
        correct: "B"
    },
    {
        question: "Which animal is primarily raised for wool production?",
        options: {
            A: "Goat",
            B: "Sheep",
            C: "Cow",
            D: "Horse"
        },
        correct: "B"
    },
    {
        question: "Which of these is a method to prevent soil erosion?",
        options: {
            A: "Deforestation",
            B: "Crop rotation",
            C: "Overgrazing",
            D: "Urbanization"
        },
        correct: "B"
    },
    {
        question: "What type of farming uses no synthetic chemicals?",
        options: {
            A: " Organic farmingy",
            B: " Industrial farming",
            C: "Monoculture farming",
            D: "Agroforestry"
        },
        correct: "A"
    },
    {
        question: "Which of the following is a major source of protein in animal feed?",
        options: {
            A: "Corn ",
            B: "Soybean",
            C: "Rice",
            D: "Wheat"
        },
        correct: "B"
    },
    {
        question: "Which of these practices helps improve soil fertility?",
        options: {
            A: "Clear-cutting",
            B: "Crop rotation",
            C: "Overgrazing",
            D: "Erosion"
        },
        correct: "B"
    },
    // Hard Questions
    {
        question: "Which process involves cultivating aquatic organisms like fish, crustaceans, and plants in controlled environments?",
        options: {
            A: "Mariculture",
            B: "Aquaponics",
            C: "Hydroponics",
            D: "Aquaculture"
        },
        correct: "D"
    },
    {
        question: "What is the primary purpose of mycorrhizal fungi in agriculture?",
        options: {
            A: "To improve plant resistance to pests",
            B: "To fix nitrogen in the soil",
            C: "To increase water and nutrient absorption",
            D: "To enhance crop flavor"
        },
        correct: "C"
    },
    {
        question: "Which soil pH range is generally considered optimal for most crop production?",
        options: {
            A: "4.5 to 5.5",
            B: "5.5 to 6.5",
            C: "6.0 to 7.5",
            D: "7.5 to 8.5"
        },
        correct: "C"
    },
    {
        question: "What is a “transgenic” crop?",
        options: {
            A: "A crop resistant to pests",
            B: "A crop modified by genes from another species",
            C: "A crop grown without soil",
            D: "A crop that requires less water"
        },
        correct: "B"
    },
    {
        question: "Which of the following pests is specifically known to attack maize crops?",
        options: {
            A: "Fall armyworm",
            B: "Colorado potato beetle",
            C: "Boll weevil",
            D: "Flea beetle"
        },
        correct: "A"
    },
    {
        question: "Which practice involves planting different crops in succession on the same land to improve soil health?",
        options: {
            A: "Monoculture",
            B: "Crop rotation",
            C: "Intercropping",
            D: "Terracing"
        },
        correct: "B"
    },
    {
        question: "Which country is the largest producer of coffee beans in the world?",
        options: {
            A: "Vietnam",
            B: "Colombia",
            C: "Brazil",
            D: "Indonesia"
        },
        correct: "C"
    },
    {
        question: "What does IPM stand for in agriculture?",
        options: {
            A: " Integrated Plant Management",
            B: "Intensive Pest Monitoring1",
            C: "Integrated Pest Management",
            D: "Inclusive Production Methods"
        },
        correct: "C"
    },
    {
        question: "What is the purpose of a windbreak in agricultural practices?",
        options: {
            A: "To increase soil nutrients",
            B: "To reduce wind erosion and protect crops",
            C: "To irrigate crops more effectively",
            D: " To attract beneficial insects"
        },
        correct: "B"
    },
    {
        question: "Which nutrient deficiency often leads to chlorosis in plants, where leaves turn yellow?",
        options: {
            A: "Nitrogen",
            B: "Calcium",
            C: "Magnesium",
            D: "Potassium"
        },
        correct: "A"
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
    const quizName = "BSA";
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
    const quizName = "BSA";
    const resultsUrl = `/scorebsa.html?quiz=${quizName}&score=${score}&correct=${correctAnswers}&wrong=${incorrectAnswers}`;
    window.location.href = resultsUrl;
}

function showScoreboard() {
    const accuracy = ((correctAnswers / (correctAnswers + incorrectAnswers)) * 100).toFixed(2);
    alert(`Quiz Complete! Score: ${score}, Accuracy: ${accuracy}%`);
    submitScore();
}