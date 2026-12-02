const questions = [
    // Easy Questions
    {
        question: "What does 'HTML' stand for?",
        options: {
            A: "Hyper Text Markup Language",
            B: "Home Tool Markup Language",
            C: "Hyperlinks and Text Markup Language",
            D: "Hyper Transfer Markup Language"
        },
        correct: "A"
    },
    {
        question: "Which language is used to style web pages?",
        options: {
            A: "HTML",
            B: "CSS",
            C: "JavaScript",
            D: "SQL"
        },
        correct: "B"
    },
    {
        question: "What is the full form of CPU?",
        options: {
            A: "Central Processing Unit",
            B: "Computer Personal Unit",
            C: "Central Program Unit",
            D: "Computer Processing Unit"
        },
        correct: "A"
    },
    {
        question: "Which of the following is a programming language?",
        options: {
            A: "HTML",
            B: "CSS",
            C: "Python",
            D: "MySQL"
        },
        correct: "C"
    },
    {
        question: "Which of the following is an input device?",
        options: {
            A: "Monitor",
            B: "Mouse",
            C: "Printer",
            D: "Speaker"
        },
        correct: "B"
    },
    {
        question: "Which language runs in a web browser?",
        options: {
            A: "Java",
            B: "C",
            C: "Python",
            D: "JavaScript"
        },
        correct: "D"
    },
    {
        question: "Which of the following is a storage device?",
        options: {
            A: "Keyboard",
            B: "Hard Drive",
            C: "Monitor",
            D: "Mouse"
        },
        correct: "B"
    },
    {
        question: "What does 'RAM' stand for?",
        options: {
            A: "Random Access Memory",
            B: "Read Access Memory",
            C: "Run Access Memory",
            D: "Random Active Memory"
        },
        correct: "A"
    },
    {
        question: "Which company developed the Windows operating system?",
        options: {
            A: "Apple",
            B: "Microsoft",
            C: "Google",
            D: "Amazon"
        },
        correct: "B"
    },
    {
        question: "What does 'URL' stand for?",
        options: {
            A: "Uniform Resource Locator",
            B: "Uniform Resource Link",
            C: "Universal Resource Locator",
            D: "Universal Resource Link"
        },
        correct: "A"
    },
    // Hard Questions
    {
        question: "Which of the following is an example of a NoSQL database?",
        options: {
            A: "MySQL",
            B: "MongoDB",
            C: "PostgreSQL",
            D: "SQLite"
        },
        correct: "B"
    },
    {
        question: "Which protocol is used to secure communication over a computer network?",
        options: {
            A: "HTTP",
            B: "FTP",
            C: "SSH",
            D: "SMTP"
        },
        correct: "C"
    },
    {
        question: "What is the purpose of a 'foreign key' in a database?",
        options: {
            A: "It is a unique identifier for a record",
            B: "It connects tables together",
            C: "It defines data types",
            D: "It is used to perform searches"
        },
        correct: "B"
    },
    {
        question: "Which sorting algorithm has the best average-case time complexity?",
        options: {
            A: "Bubble Sort",
            B: "Selection Sort",
            C: "Merge Sort",
            D: "Insertion Sort"
        },
        correct: "C"
    },
    {
        question: "Which of the following is a Layer 3 device in networking?",
        options: {
            A: "Switch",
            B: "Router",
            C: "Hub",
            D: "Access Point"
        },
        correct: "B"
    },
    {
        question: "Which one is a type of DOS attack?",
        options: {
            A: "SYN flood",
            B: "Ping of death",
            C: "Buffer overflow",
            D: "All of the above"
        },
        correct: "D"
    },
    {
        question: "What does the acronym 'DNS' stand for?",
        options: {
            A: "Domain Number System",
            B: "Digital Network Server",
            C: "Domain Name System",
            D: "Digital Name Service"
        },
        correct: "C"
    },
    {
        question: "Which of the following is an example of a Class A IP address?",
        options: {
            A: "192.168.1.1",
            B: "172.16.0.1",
            C: "10.0.0.1",
            D: "255.255.255.0"
        },
        correct: "C"
    },
    {
        question: "In relational databases, what is the SQL command used to remove a table?",
        options: {
            A: "DELETE",
            B: "DROP",
            C: "REMOVE",
            D: "ALTER"
        },
        correct: "B"
    },
    {
        question: "Which hashing algorithm is considered more secure?",
        options: {
            A: "MD5",
            B: "SHA-256",
            C: "SHA-1",
            D: "CRC32"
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
    const quizName = "BSIT";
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
    const quizName = "BSIT";
    const resultsUrl = `/scorebsit.html?quiz=${quizName}&score=${score}&correct=${correctAnswers}&wrong=${incorrectAnswers}`;
    window.location.href = resultsUrl;
}

function showScoreboard() {
    const accuracy = ((correctAnswers / (correctAnswers + incorrectAnswers)) * 100).toFixed(2);
    alert(`Quiz Complete! Score: ${score}, Accuracy: ${accuracy}%`);
    submitScore();
}
