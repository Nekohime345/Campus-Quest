const questions = [
    // Easy Questions
    {
        question: "What is the purpose of an industrial computer system?",
        options: {
            A: "Entertainment",
            B: "Control and monitor industrial processes",
            C: "Gaming",
            D: "Manage personal finances"
        },
        correct: "B"
    },
    {
        question: "Which of the following is a common input device in industrial automation?",
        options: {
            A: "Keyboard",
            B: "Joystick",
            C: "Sensor",
            D: "Speaker"
        },
        correct: "C"
    },
    {
        question: "What is a PLC (Programmable Logic Controller) used for in industrial technology?",
        options: {
            A: "Control automated machinery",
            B: "Store data",
            C: "Design digital circuits",
            D: "Display graphics"
        },
        correct: "A"
    },
    {
        question: "Which programming language is commonly used to program PLCs?",
        options: {
            A: "C++",
            B: "Ladder Logic",
            C: "Python",
            D: "JavaScript"
        },
        correct: "B"
    },
    {
        question: "What is SCADA (Supervisory Control and Data Acquisition) used for?",
        options: {
            A: "Managing office applications",
            B: "Controlling industrial processes",
            C: "Running simulations",
            D: "Designing websites"
        },
        correct: "B"
    },
    {
        question: "Which component of an industrial computer system is responsible for processing data?",
        options: {
            A: "CPU",
            B: "RAM",
            C: "Storage drive",
            D: "Power supply"
        },
        correct: "A"
    },
    {
        question: "Which type of software is typically used for industrial system monitoring?",
        options: {
            A: "Office suite",
            B: "SCADA software",
            C: "Video editing software",
            D: "Database management system"
        },
        correct: "B"
    },
    {
        question: "What does 'IoT' stand for in industrial technology?",
        options: {
            A: "Internal Optimization Technology",
            B: "Industrial Operational Tools",
            C: "Internet of Things",
            D: "Internet of Transmissions"
        },
        correct: "C"
    },
    {
        question: "What is the role of sensors in industrial automation?",
        options: {
            A: "To collect data and provide feedback",
            B: "To display information to users",
            C: "To generate power",
            D: "To store data"
        },
        correct: "A"
    },
    {
        question: "Which type of network is commonly used for industrial communication?",
        options: {
            A: "LAN",
            B: "WAN",
            C: "Fieldbus",
            D: "Bluetooth"
        },
        correct: "C"
    },

    // Hard Questions
    {
        question: "What is the function of a human-machine interface (HMI) in industrial systems?",
        options: {
            A: "Provides communication between users and machines",
            B: "Controls hardware",
            C: "Runs machine learning algorithms",
            D: "Manages industrial databases"
        },
        correct: "A"
    },
    {
        question: "What is the role of a power supply in an industrial control system?",
        options: {
            A: "It powers the sensors",
            B: "It regulates the voltage levels for the system",
            C: "It controls data flow",
            D: "It stores data"
        },
        correct: "B"
    },
    {
        question: "Which type of memory is typically used in industrial embedded systems?",
        options: {
            A: "ROM",
            B: "Flash memory",
            C: "RAM",
            D: "Cache memory"
        },
        correct: "B"
    },
    {
        question: "Which protocol is commonly used for communication between industrial devices?",
        options: {
            A: "Modbus",
            B: "HTTP",
            C: "FTP",
            D: "SMTP"
        },
        correct: "A"
    },
    {
        question: "What is the purpose of industrial robotics in manufacturing?",
        options: {
            A: "To play music",
            B: "To automate tasks and improve precision",
            C: "To design logos",
            D: "To perform calculations"
        },
        correct: "B"
    },
    {
        question: "What does the term 'embedded system' refer to in industrial technology?",
        options: {
            A: "A system designed for personal use",
            B: "A system with a dedicated function within a larger system",
            C: "A system used for office work",
            D: "A general-purpose computer"
        },
        correct: "B"
    },
    {
        question: "What is the purpose of a programmable logic controller (PLC) in manufacturing?",
        options: {
            A: "To run office applications",
            B: "To control production line machinery",
            C: "To create 3D designs",
            D: "To store video files"
        },
        correct: "B"
    },
    {
        question: "Which of the following is used to protect industrial computers and networks from external threats?",
        options: {
            A: "Firewalls",
            B: "Modems",
            C: "Mouse pads",
            D: "Printers"
        },
        correct: "A"
    },
    {
        question: "Which programming language is typically used to develop embedded systems for industrial applications?",
        options: {
            A: "JavaScript",
            B: "Python",
            C: "C",
            D: "Java"
        },
        correct: "C"
    },
    {
        question: "What does 'Industrial IoT' (IIoT) refer to?",
        options: {
            A: "Smartphones used in factories",
            B: "Industrial applications using internet-connected devices",
            C: "The use of consumer IoT in industrial sectors",
            D: "A new social media platform for industries"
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
    const quizName = "BIT-C";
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
    const quizName = "BIT-C";
    const resultsUrl = `/scorebitc.html?quiz=${quizName}&score=${score}&correct=${correctAnswers}&wrong=${incorrectAnswers}`;
    window.location.href = resultsUrl;
}

function showScoreboard() {
    const accuracy = ((correctAnswers / (correctAnswers + incorrectAnswers)) * 100).toFixed(2);
    alert(`Quiz Complete! Score: ${score}, Accuracy: ${accuracy}%`);
    submitScore();
}
