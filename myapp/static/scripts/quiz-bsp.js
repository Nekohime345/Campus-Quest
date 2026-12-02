const questions = [
    // Easy Questions
    {
        question: "Who is known as the father of psychology?",
        options: {
            A: "Sigmund Freudeat",
            B: " B.F. Skinner",
            C: "Wilhelm Wundt ",
            D: "Ivan Pavlov"
        },
        correct: "C"
    },
    {
        question: "Which psychological approach focuses on observable behaviors rather than mental processes?",
        options: {
            A: "Humanistic",
            B: "Psychoanalytic",
            C: "Behaviorism",
            D: "Cognitive"
        },
        correct: "C"
    },
    {
        question: "Which of the following is a method commonly used in psychology to gather information about a person’s thoughts and behaviors?",
        options: {
            A: "Experiment",
            B: "Survey",
            C: "Inference",
            D: "Analysis"
        },
        correct: "B"
    },
    {
        question: "What is the primary goal of a clinical psychologist?",
        options: {
            A: "Help people with mental health issues",
            B: "Conduct experiments",
            C: "Study animal behavior",
            D: "Teach psychology courses"
        },
        correct: "A"
    },
    {
        question: "Which part of the brain is primarily responsible for processing emotions?",
        options: {
            A: "Hippocampus",
            B: "Cerebellum",
            C: "Medulla",
            D: "Amygdala"
        },
        correct: "D"
    },
    {
        question: "What psychological principle involves learning through rewards and punishments?",
        options: {
            A: "Operant conditioning ",
            B: "Classical conditioning",
            C: "Observational learning",
            D: "Insight learning"
        },
        correct: "A"
    },
    {
        question: "Which famous psychologist developed the hierarchy of needs?",
        options: {
            A: "Carl Rogers",
            B: "Abraham Maslow ",
            C: "Alfred Adler",
            D: "Erik Erikson"
        },
        correct: "B"
    },
    {
        question: "Which part of Freud’s personality structure is responsible for dealing with reality?",
        options: {
            A: " Id",
            B: " Superegog",
            C: "Ego",
            D: "Subconscious"
        },
        correct: "C"
    },
    {
        question: "In developmental psychology, what stage follows the sensorimotor stage according to Piaget?",
        options: {
            A: "Formal operational",
            B: "Concrete operational",
            C: "Preoperational",
            D: "Postoperational"
        },
        correct: "C"
    },
    {
        question: "Which field of psychology studies how people influence each other’s thoughts, feelings, and actions?",
        options: {
            A: "Developmental psychology",
            B: "Social psychology ",
            C: "Cognitive psychology",
            D: "Clinical psychology"
        },
        correct: "B"
    },
    // Hard Questions
    {
        question: "Which part of the brain is primarily responsible for regulating emotions?",
        options: {
            A: "Occipital lobe",
            B: "Parietal lobe",
            C: "Limbic system",
            D: "Cerebellum"
        },
        correct: "C"
    },
    {
        question: "Who is considered the father of psychoanalysis?",
        options: {
            A: "Carl Jung",
            B: "William James",
            C: "Sigmund Freud",
            D: "B.F. Skinner"
        },
        correct: "C"
    },
    {
        question: "Which psychological perspective emphasizes the study of observable behaviors rather than internal mental states?",
        options: {
            A: "Behavioral",
            B: "Humanistic",
            C: "Cognitive",
            D: "Psychodynamic"
        },
        correct: "A"
    },
    {
        question: "What is the main focus of industrial-organizational psychology?",
        options: {
            A: "Improving workplace productivity and employee well-being",
            B: "Analyzing childhood development",
            C: "Studying mental disorders",
            D: "Researching brain functions"
        },
        correct: "A"
    },
    {
        question: "In developmental psychology, the theory that emphasizes stages of psychosocial development was proposed by:",
        options: {
            A: "Lawrence Kohlberg",
            B: "Lev Vygotsky",
            C: "Jean Piaget",
            D: " Erik Erikson"
        },
        correct: "D"
    },
    {
        question: "Which type of conditioning involves learning through rewards and punishments?",
        options: {
            A: "Classical conditioning",
            B: "Operant conditioning",
            C: "Insight learning",
            D: "Observational learning"
        },
        correct: "B"
    },
    {
        question: "Which term describes the psychological phenomenon where individuals in a group setting may feel a reduced sense of personal responsibility?",
        options: {
            A: "Cognitive dissonance",
            B: "Groupthink",
            C: "Social loafing",
            D: "Confirmation bias"
        },
        correct: "C"
    },
    {
        question: "What is the purpose of a double-blind experiment in psychological research?",
        options: {
            A: "To ensure participants receive equal treatment",
            B: "To increase sample size",
            C: "To prevent bias from both participants and researchers",
            D: "To limit the amount of variables"
        },
        correct: "C"
    },
    {
        question: "Which psychologist is known for the hierarchy of needs?",
        options: {
            A: "Abraham Maslow",
            B: "Carl Rogers",
            C: "Albert Bandura",
            D: "Sigmund Freud"
        },
        correct: "A"
    },
    {
        question: "In social psychology, the concept that we tend to attribute others' actions to their personality while attributing our own actions to situational factors is known as:",
        options: {
            A: "Self-serving bias",
            B: "Fundamental attribution error",
            C: "Actor-observer bias",
            D: "Hindsight bias"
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
    const quizName = "BSP";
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
    const quizName = "BSP";
    const resultsUrl = `/scorebsp.html?quiz=${quizName}&score=${score}&correct=${correctAnswers}&wrong=${incorrectAnswers}`;
    window.location.href = resultsUrl;
}

function showScoreboard() {
    const accuracy = ((correctAnswers / (correctAnswers + incorrectAnswers)) * 100).toFixed(2);
    alert(`Quiz Complete! Score: ${score}, Accuracy: ${accuracy}%`);
    submitScore();
}