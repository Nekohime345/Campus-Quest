const questions = [
    // Easy Questions
    {
        question: "What is the main focus of environmental science?",
        options: {
            A: "Maximizing industrial production",
            B: "Understanding and preserving the environment",
            C: "Reducing urbanization",
            D: "Increasing pollution levels"
        },
        correct: "B"
    },
    {
        question: "Which of the following is a renewable source of energy?",
        options: {
            A: "Coal",
            B: "Natural Gas",
            C: "Wind Energy",
            D: "Nuclear Energy"
        },
        correct: "C"
    },
    {
        question: "Which process is responsible for the depletion of the ozone layer?",
        options: {
            A: "Deforestation",
            B: "Greenhouse gas emissions",
            C: "CFCs (Chlorofluorocarbons)",
            D: "Overfishing"
        },
        correct: "C"
    },
    {
        question: "What is the primary goal of conservation biology?",
        options: {
            A: "Increasing species diversity",
            B: "Preventing the extinction of species",
            C: "Promoting urbanization",
            D: "Encouraging deforestation"
        },
        correct: "B"
    },
    {
        question: "What is the greenhouse effect?",
        options: {
            A: "Cooling of the Earth's atmosphere",
            B: "Warming of the Earth's atmosphere due to trapped gases",
            C: "Formation of clouds in the sky",
            D: "Ozone depletion"
        },
        correct: "B"
    },
    {
        question: "Which type of pollution is primarily caused by vehicle emissions?",
        options: {
            A: "Noise pollution",
            B: "Air pollution",
            C: "Water pollution",
            D: "Light pollution"
        },
        correct: "B"
    },
    {
        question: "Who is considered the father of modern environmentalism?",
        options: {
            A: "Rachel Carson",
            B: "John Muir",
            C: "Henry David Thoreau",
            D: "David Attenborough"
        },
        correct: "A"
    },
    {
        question: "What does the acronym 'EPA' stand for?",
        options: {
            A: "Environmental Protection Agency",
            B: "Energy Policy Act",
            C: "Endangered Plants Association",
            D: "Ecological Preservation Agency"
        },
        correct: "A"
    },
    {
        question: "Which of the following is a major contributor to ocean pollution?",
        options: {
            A: "Plastic waste",
            B: "Noise from ships",
            C: "Airborne toxins",
            D: "Radiation from nuclear plants"
        },
        correct: "A"
    },
    {
        question: "What is the main cause of global climate change?",
        options: {
            A: "Natural processes",
            B: "Human activities, especially fossil fuel combustion",
            C: "Solar activity",
            D: "Increased volcanic eruptions"
        },
        correct: "B"
    },

    // Hard Questions
    {
        question: "What is the concept of sustainable development?",
        options: {
            A: "Development that meets the needs of the present without compromising future generations",
            B: "Exploiting natural resources for economic growth",
            C: "Reducing the population to conserve resources",
            D: "Increasing carbon emissions to boost energy production"
        },
        correct: "A"
    },
    {
        question: "Which of the following is a consequence of deforestation?",
        options: {
            A: "Increase in biodiversity",
            B: "Soil erosion",
            C: "Reduction in greenhouse gases",
            D: "Increase in oxygen levels"
        },
        correct: "B"
    },
    {
        question: "What is the primary objective of environmental impact assessments?",
        options: {
            A: "To predict the environmental consequences of a project",
            B: "To increase industrial productivity",
            C: "To reduce government regulations",
            D: "To promote urbanization"
        },
        correct: "A"
    },
    {
        question: "What is the 'Carbon Footprint'?",
        options: {
            A: "The amount of carbon stored in the soil",
            B: "The total amount of carbon dioxide emitted by human activities",
            C: "The weight of carbon in the Earth's atmosphere",
            D: "The amount of carbon dioxide absorbed by forests"
        },
        correct: "B"
    },
    {
        question: "Which process involves the conversion of organic waste into compost?",
        options: {
            A: "Photosynthesis",
            B: "Biodegradation",
            C: "Landfilling",
            D: "Incineration"
        },
        correct: "B"
    },
    {
        question: "What does the term 'biodiversity' refer to?",
        options: {
            A: "The diversity of plant species",
            B: "The variety of life forms on Earth",
            C: "The protection of endangered species",
            D: "The diversity of food sources"
        },
        correct: "B"
    },
    {
        question: "What is the primary environmental issue caused by plastic waste?",
        options: {
            A: "Air pollution",
            B: "Water pollution and harm to marine life",
            C: "Soil contamination",
            D: "Noise pollution"
        },
        correct: "B"
    },
    {
        question: "What is the purpose of the Paris Agreement?",
        options: {
            A: "To protect biodiversity in protected areas",
            B: "To reduce global greenhouse gas emissions",
            C: "To regulate the use of plastics worldwide",
            D: "To conserve water resources"
        },
        correct: "B"
    },
    {
        question: "Which international body is responsible for monitoring climate change?",
        options: {
            A: "United Nations Environment Programme (UNEP)",
            B: "World Health Organization (WHO)",
            C: "International Monetary Fund (IMF)",
            D: "World Wildlife Fund (WWF)"
        },
        correct: "A"
    },

    {
        question: "What is the process by which plants convert sunlight into energy?",
        options: {
            A: "Respiration",
            B: "Transpiration",
            C: "Photosynthesis",
            D: "Fermentation"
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
    const quizName = "BSES";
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
    const quizName = "BSES";
    const resultsUrl = `/scorebses.html?quiz=${quizName}&score=${score}&correct=${correctAnswers}&wrong=${incorrectAnswers}`;
    window.location.href = resultsUrl;
}

function showScoreboard() {
    const accuracy = ((correctAnswers / (correctAnswers + incorrectAnswers)) * 100).toFixed(2);
    alert(`Quiz Complete! Score: ${score}, Accuracy: ${accuracy}%`);
    submitScore();
}