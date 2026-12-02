const questions = [
    // Easy Questions
    {
        question: "What is the primary purpose of forestry?",
        options: {
            A: "To promote urbanization",
            B: "To manage and conserve forests",
            C: "To reduce agricultural land",
            D: "To eliminate wildlife"
        },
        correct: "B"
    },
    {
        question: "Which of the following is a renewable resource managed in forestry?",
        options: {
            A: "Coal",
            B: "Natural gas",
            C: "Timber",
            D: "Iron ore"
        },
        correct: "C"
    },
    {
        question: "What is the term for planting trees to restore forest cover?",
        options: {
            A: "Deforestation",
            B: "Afforestation",
            C: "Urbanization",
            D: "Agriculture"
        },
        correct: "B"
    },
    {
        question: "What is the main role of forest rangers?",
        options: {
            A: "Constructing buildings",
            B: "Monitoring and protecting forests",
            C: "Fishing in lakes",
            D: "Managing urban parks"
        },
        correct: "B"
    },
    {
        question: "Which of the following is a benefit of forests?",
        options: {
            A: "Increasing carbon emissions",
            B: "Preventing soil erosion",
            C: "Reducing oxygen levels",
            D: "Promoting desertification"
        },
        correct: "B"
    },
    {
        question: "What is a common tree species used in reforestation projects?",
        options: {
            A: "Mangrove",
            B: "Mahogany",
            C: "Corn",
            D: "Rice"
        },
        correct: "B"
    },
    {
        question: "Which layer of the forest receives the most sunlight?",
        options: {
            A: "Forest floor",
            B: "Understory",
            C: "Canopy",
            D: "Emergent layer"
        },
        correct: "D"
    },
    {
        question: "What does sustainable forestry aim to achieve?",
        options: {
            A: "Maximizing timber harvest without replanting",
            B: "Balancing environmental, economic, and social needs",
            C: "Clearing all forests for agriculture",
            D: "Eliminating wildlife habitats"
        },
        correct: "B"
    },
    {
        question: "What is the process of measuring forest resources called?",
        options: {
            A: "Soil testing",
            B: "Forest inventory",
            C: "Timber grading",
            D: "Silviculture"
        },
        correct: "B"
    },
    {
        question: "Which organization is primarily responsible for global forest conservation efforts?",
        options: {
            A: "UNESCO",
            B: "World Wildlife Fund (WWF)",
            C: "Greenpeace",
            D: "Food and Agriculture Organization (FAO)"
        },
        correct: "D"
    },

    // Hard Questions
    {
        question: "What is the term for managing forests for timber production over time?",
        options: {
            A: "Agroforestry",
            B: "Silviculture",
            C: "Deforestation",
            D: "Urban forestry"
        },
        correct: "B"
    },
    {
        question: "What is the main principle of agroforestry?",
        options: {
            A: "Growing crops in deserts",
            B: "Integrating trees and agriculture on the same land",
            C: "Clearing forests for agriculture",
            D: "Converting wetlands into farmland"
        },
        correct: "B"
    },
    {
        question: "Which tool is commonly used for mapping forest areas?",
        options: {
            A: "Compass",
            B: "GPS and GIS technology",
            C: "Thermometer",
            D: "Altimeter"
        },
        correct: "B"
    },
    {
        question: "Which type of forest is characterized by high biodiversity and rainfall?",
        options: {
            A: "Coniferous forest",
            B: "Tropical rainforest",
            C: "Savanna",
            D: "Deciduous forest"
        },
        correct: "B"
    },
    {
        question: "What is the process of carbon sequestration in forests?",
        options: {
            A: "The release of carbon dioxide into the atmosphere",
            B: "The absorption of carbon dioxide by trees",
            C: "The conversion of trees into fossil fuels",
            D: "The production of methane in wetlands"
        },
        correct: "B"
    },
    {
        question: "What is the key focus of watershed management in forestry?",
        options: {
            A: "Maximizing timber harvest",
            B: "Conserving soil and water resources",
            C: "Increasing grazing lands",
            D: "Developing urban landscapes"
        },
        correct: "B"
    },
    {
        question: "Which act is designed to protect endangered species in their natural habitat?",
        options: {
            A: "Wildlife Protection Act",
            B: "Forest Act",
            C: "Biodiversity Conservation Act",
            D: "Environment Protection Act"
        },
        correct: "A"
    },
    {
        question: "Which silvicultural system involves clear-cutting followed by replanting?",
        options: {
            A: "Selective cutting",
            B: "Shelterwood system",
            C: "Clear-cutting system",
            D: "Seed tree system"
        },
        correct: "C"
    },
    {
        question: "What is the purpose of forest certification programs like FSC?",
        options: {
            A: "To promote illegal logging",
            B: "To ensure sustainable forest management",
            C: "To reduce reforestation efforts",
            D: "To increase monoculture plantations"
        },
        correct: "B"
    },
    {
        question: "Which forestry concept focuses on managing wildlife habitats alongside timber production?",
        options: {
            A: "Integrated Forest Management",
            B: "Urban Forestry",
            C: "Monoculture Plantation",
            D: "Timber Harvesting"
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
    const quizName = "BSF";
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
    const quizName = "BSF";
    const resultsUrl = `/scorebsf.html?quiz=${quizName}&score=${score}&correct=${correctAnswers}&wrong=${incorrectAnswers}`;
    window.location.href = resultsUrl;
}

function showScoreboard() {
    const accuracy = ((correctAnswers / (correctAnswers + incorrectAnswers)) * 100).toFixed(2);
    alert(`Quiz Complete! Score: ${score}, Accuracy: ${accuracy}%`);
    submitScore();
}