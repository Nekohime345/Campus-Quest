const questions = [
    // Easy Questions
    {
        question: "What does BEED stand for?",
        options: {
            A: "Bachelor of Education in Early Development",
            B: "Bachelor of Elementary Education",
            C: "Bachelor of Education in Elementary Development",
            D: "Basic Education and Early Development"
        },
        correct: "B"
    },
    {
        question: "Which subject focuses on teaching children to read and write?",
        options: {
            A: "Science",
            B: "Physical Education",
            C: "Language and Literacy",
            D: "Mathematics"
        },
        correct: "C"
    },
    {
        question: "Which area is NOT a major focus in the BEED curriculum?",
        options: {
            A: "Mathematics",
            B: "Music and Arts",
            C: "Agricultural Engineering",
            D: "Social Studies"
        },
        correct: "C"
    },
    {
        question: "What age group is typically taught by BEED graduates?",
        options: {
            A: "Preschool and early elementary",
            B: "Middle school and high school",
            C: "College",
            D: "Adults in community programs"
        },
        correct: "A"
    },
    {
        question: "Which skill is essential for BEED students to develop?",
        options: {
            A: "Advanced calculus",
            B: "Classroom management",
            C: "Aerodynamics",
            D: "Business administration"
        },
        correct: "B"
    },
    {
        question: "What is one key trait of an effective elementary school teacher?",
        options: {
            A: "Strictness",
            B: "Flexibility",
            C: "Indifference",
            D: "Introversion"
        },
        correct: "B"
    },
    {
        question: "Which course focuses on understanding young learners’ behavior and development?",
        options: {
            A: "Child Psychology",
            B: "Calculus",
            C: "Basic Accounting",
            D: "Science"
        },
        correct: "A"
    },
    {
        question: "Which subject area includes phonics, grammar, and vocabulary?",
        options: {
            A: "Science",
            B: "Social Studies",
            C: "Physical Education",
            D: "English"
        },
        correct: "D"
    },
    {
        question: "Which activity would a BEED student likely use to help children learn counting?",
        options: {
            A: "Storytelling",
            B: "Puzzles",
            C: "Cooking",
            D: "Play-acting"
        },
        correct: "B"
    },
    {
        question: "Why is it important for BEED students to study inclusive education?",
        options: {
            A: "To focus only on top-performing students",
            B: "To understand the needs of all students, including those with disabilities",
            C: "To limit students to specific learning styles",
            D: "To exclude students with learning difficulties"
        },
        correct: "B"
    },
    // Hard Questions
    {
        question: "Which theory focuses on learning through imitation and observation?",
        options: {
            A: "Constructivist Theory",
            B: "Social Learning Theory",
            C: "Behaviorist Theory",
            D: "Cognitive Development Theory"
        },
        correct: "B"
    },
    {
        question: "Who is considered the Father of Modern Education?",
        options: {
            A: "Johann Heinrich Pestalozzi",
            B: "Maria Montessori",
            C: "Jean Piaget",
            D: "John Dewey"
        },
        correct: "A"
    },
    {
        question: "In which grade levels are BEED graduates typically expected to teach?",
        options: {
            A: "Preschool to Grade 6",
            B: "Grades 7 to 12",
            C: "College level",
            D: "Graduate School"
        },
        correct: "A"
    },
    {
        question: "What is one of the key competencies emphasized in the BEED program?",
        options: {
            A: "Advanced medical procedures",
            B: "Proficiency in primary education teaching methods",
            C: "Expertise in digital marketing strategies",
            D: "Mastery of legal and ethical issues in corporate law"
        },
        correct: "B"
    },
    {
        question: "Which teaching methodology is often encouraged in BEED to enhance student engagement?",
        options: {
            A: "Passive lecturing",
            B: "Data mining techniques",
            C: "Corporate training programs",
            D: "Project-based learning"
        },
        correct: "D"
    },
    {
        question: "What is 'phonics' primarily used for in elementary education?",
        options: {
            A: "Teaching art using visual patterns",
            B: "Teaching mathematics using symbols",
            C: "Teaching reading by correlating sounds with letters",
            D: "Child Development"
        },
        correct: "C"
    },
    {
        question: "Which of the following is an important aspect of classroom management for elementary teachers?",
        options: {
            A: "Ensuring strict silence throughout the day",
            B: "Creating a positive and supportive learning environment",
            C: "Using complex assessments",
            D: "Providing limited feedback to students"
        },
        correct: "B"
    },
    {
        question: "What educational philosophy focuses on learning through direct experience and reflection?",
        options: {
            A: "Essentialism",
            B: "Constructivism",
            C: "Perennialism",
            D: "Idealism"
        },
        correct: "B "
    },
    {
        question: "Which BEED specialization focuses on fostering language and literacy skills in young children?",
        options: {
            A: "Social Studies",
            B: "Mathematics Education",
            C: "Language and Literacy Education",
            D: "Physical Science"
        },
        correct: "C"
    },
    {
        question: "Which approach emphasizes the importance of students building their own understanding?",
        options: {
            A: "Behaviorist approach",
            B: "Constructivist approach",
            C: "Direct instruction",
            D: "Traditional approach"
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
    const quizName = "BEED";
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
    const quizName = "BEED";
    const resultsUrl = `/scorebeed.html?quiz=${quizName}&score=${score}&correct=${correctAnswers}&wrong=${incorrectAnswers}`;
    window.location.href = resultsUrl;
}

function showScoreboard() {
    const accuracy = ((correctAnswers / (correctAnswers + incorrectAnswers)) * 100).toFixed(2);
    alert(`Quiz Complete! Score: ${score}, Accuracy: ${accuracy}%`);
    submitScore();
}