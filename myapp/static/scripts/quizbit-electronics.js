const questions = [
    // Easy Questions
    {
        question: "What is the primary purpose of electronics in modern devices?",
        options: {
            A: "To improve color",
            B: "To enable digital processing and control",
            C: "To increase mechanical strength",
            D: "To enhance wireless signals only"
        },
        correct: "B"
    },
    {
        question: "Which tool is commonly used to measure electrical voltage?",
        options: {
            A: "Oscilloscope",
            B: "Multimeter",
            C: "Screwdriver",
            D: "Wrench"
        },
        correct: "B"
    },
    {
        question: "What does 'LED' stand for in electronics?",
        options: {
            A: "Light Emitting Device",
            B: "Light Emitting Diode",
            C: "Laser Emitting Device",
            D: "Light Energy Detector"
        },
        correct: "B"
    },
    {
        question: "Which component is used to store electrical energy in a circuit?",
        options: {
            A: "Resistor",
            B: "Capacitor",
            C: "Inductor",
            D: "Transistor"
        },
        correct: "B"
    },
    {
        question: "What is the function of a resistor?",
        options: {
            A: "To store energy",
            B: "To control current flow",
            C: "To emit light",
            D: "To increase voltage"
        },
        correct: "B"
    },
    {
        question: "Which electronic component emits light when current flows through it?",
        options: {
            A: "Resistor",
            B: "Transistor",
            C: "LED",
            D: "Capacitor"
        },
        correct: "C"
    },
    {
        question: "What unit is electrical resistance measured in?",
        options: {
            A: "Ohms",
            B: "Volts",
            C: "Amperes",
            D: "Watts"
        },
        correct: "A"
    },
    {
        question: "Which device converts AC to DC in electronic circuits?",
        options: {
            A: "Resistor",
            B: "Capacitor",
            C: "Rectifier",
            D: "Inductor"
        },
        correct: "C"
    },
    {
        question: "What is the purpose of a fuse in an electronic circuit?",
        options: {
            A: "To amplify signals",
            B: "To protect against overcurrent",
            C: "To increase voltage",
            D: "To store energy"
        },
        correct: "B"
    },
    {
        question: "What does 'DC' stand for in electronics?",
        options: {
            A: "Direct Circuit",
            B: "Direct Current",
            C: "Dynamic Current",
            D: "Double Circuit"
        },
        correct: "B"
    },

    // Hard Questions
    {
        question: "In electronics, what is an oscilloscope used for?",
        options: {
            A: "Measuring distance",
            B: "Viewing voltage changes over time",
            C: "Detecting magnetic fields",
            D: "Monitoring current levels only"
        },
        correct: "B"
    },
    {
        question: "What does 'IC' stand for in electronics?",
        options: {
            A: "Integrated Circuit",
            B: "Insulated Conductor",
            C: "Inverter Coil",
            D: "Input Control"
        },
        correct: "A"
    },
    {
        question: "Which type of semiconductor material is commonly used in electronics?",
        options: {
            A: "Copper",
            B: "Silicon",
            C: "Aluminum",
            D: "Gold"
        },
        correct: "B"
    },
    {
        question: "What does an inductor do in an AC circuit?",
        options: {
            A: "Increases resistance",
            B: "Stores energy in a magnetic field",
            C: "Converts AC to DC",
            D: "Emits light"
        },
        correct: "B"
    },
    {
        question: "What is the primary role of a microcontroller in an electronic system?",
        options: {
            A: "To transmit power",
            B: "To control and execute programmed instructions",
            C: "To store energy",
            D: "To amplify signals"
        },
        correct: "B"
    },
    {
        question: "What does 'PWM' stand for in electronics?",
        options: {
            A: "Pulse Width Modulation",
            B: "Power With Modulation",
            C: "Proportional Wave Mode",
            D: "Pulse Wired Module"
        },
        correct: "A"
    },
    {
        question: "Which device is used to step down or step up voltage in a circuit?",
        options: {
            A: "Diode",
            B: "Resistor",
            C: "Transformer",
            D: "Capacitor"
        },
        correct: "C"
    },
    {
        question: "What is the primary function of a transistor in a circuit?",
        options: {
            A: "To increase resistance",
            B: "To act as a switch or amplifier",
            C: "To decrease voltage",
            D: "To store charge"
        },
        correct: "B"
    },
    {
        question: "What does 'MOSFET' stand for?",
        options: {
            A: "Metal Oxide Semiconductor Field Effect Transistor",
            B: "Magnetic Oxide Semiconductor Field Emission Transistor",
            C: "Micro Optical Semiconductor Field Effect Transistor",
            D: "Magnetic Oscillator Semiconductor Field Energy Transmitter"
        },
        correct: "A"
    },
    {
        question: "In digital electronics, what is the primary function of a flip-flop?",
        options: {
            A: "To amplify signals",
            B: "To store a single bit of data",
            C: "To filter noise",
            D: "To convert DC to AC"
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
    const quizName = "BIT-E";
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
    const quizName = "BIT-E";
    const resultsUrl = `/scorebite.html?quiz=${quizName}&score=${score}&correct=${correctAnswers}&wrong=${incorrectAnswers}`;
    window.location.href = resultsUrl;
}

function showScoreboard() {
    const accuracy = ((correctAnswers / (correctAnswers + incorrectAnswers)) * 100).toFixed(2);
    alert(`Quiz Complete! Score: ${score}, Accuracy: ${accuracy}%`);
    submitScore();
}
