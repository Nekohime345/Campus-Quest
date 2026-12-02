const questions = [
    // Easy Questions
    {
        question: "What is the purpose of garment pattern drafting?",
        options: {
            A: "To create decorative art",
            B: "To develop accurate garment pieces",
            C: "To cut fabric quickly",
            D: "To measure cloth weight"
        },
        correct: "B"
    },
    {
        question: "Which tool is commonly used to take measurements in garment making?",
        options: {
            A: "Ruler",
            B: "Compass",
            C: "Measuring tape",
            D: "Calculator"
        },
        correct: "C"
    },
    {
        question: "What does 'seam allowance' mean in garment construction?",
        options: {
            A: "Extra fabric for stitching",
            B: "Space for garment labels",
            C: "Area for decorative stitching",
            D: "Allowance for fabric shrinkage"
        },
        correct: "A"
    },
    {
        question: "What is the purpose of a dress form?",
        options: {
            A: "To cut fabric",
            B: "To iron garments",
            C: "To pin and adjust fabric on a mannequin",
            D: "To sew clothes quickly"
        },
        correct: "C"
    },
    {
        question: "What type of stitch is used for sewing buttonholes?",
        options: {
            A: "Backstitch",
            B: "Overlock stitch",
            C: "Zigzag stitch",
            D: "Blind stitch"
        },
        correct: "C"
    },
    {
        question: "Which fabric type is known for its elasticity?",
        options: {
            A: "Cotton",
            B: "Silk",
            C: "Linen",
            D: "Spandex"
        },
        correct: "D"
    },
    {
        question: "What is the function of interfacing in garments?",
        options: {
            A: "To reinforce fabric",
            B: "To stretch fabric",
            C: "To add color",
            D: "To create seams"
        },
        correct: "A"
    },
    {
        question: "What is a serger used for?",
        options: {
            A: "Adding decorative stitches",
            B: "Cutting fabric",
            C: "Sewing fabric edges",
            D: "Measuring fabric width"
        },
        correct: "C"
    },
    {
        question: "What is the process of grading in garment production?",
        options: {
            A: "Adjusting fabric color",
            B: "Sizing patterns for different sizes",
            C: "Adding decorative elements",
            D: "Cutting fabric shapes"
        },
        correct: "B"
    },
    {
        question: "What does 'bias' refer to in garment making?",
        options: {
            A: "The edge of the fabric",
            B: "The length of the fabric",
            C: "The diagonal direction of the fabric",
            D: "The thickness of the fabric"
        },
        correct: "C"
    },

    // Hard Questions
    {
        question: "Which machine stitch is used to prevent fabric edges from fraying?",
        options: {
            A: "Straight stitch",
            B: "Zigzag stitch",
            C: "Overlock stitch",
            D: "Buttonhole stitch"
        },
        correct: "C"
    },
    {
        question: "What is the purpose of a dart in garment construction?",
        options: {
            A: "To add volume to sleeves",
            B: "To create shaping around the bust or waist",
            C: "To add decorative detail",
            D: "To reinforce seams"
        },
        correct: "B"
    },
    {
        question: "Which fabric is typically used for lightweight summer garments?",
        options: {
            A: "Wool",
            B: "Linen",
            C: "Velvet",
            D: "Denim"
        },
        correct: "B"
    },
    {
        question: "What is the purpose of pleats in garment design?",
        options: {
            A: "To add decorative detail",
            B: "To provide extra warmth",
            C: "To create volume or structure",
            D: "To reinforce stitching"
        },
        correct: "C"
    },
    {
        question: "What does GSM stand for in textiles?",
        options: {
            A: "Grams per Square Meter",
            B: "General Sewing Method",
            C: "Gauge Stitch Measurement",
            D: "Global Standard Measure"
        },
        correct: "A"
    },
    {
        question: "Which technique helps prevent the edges of fabric from curling or fraying?",
        options: {
            A: "Starching",
            B: "Hemming",
            C: "Pleating",
            D: "Dyeing"
        },
        correct: "B"
    },
    {
        question: "What is a French seam?",
        options: {
            A: "A decorative outside seam",
            B: "A seam that encases raw edges",
            C: "A temporary seam for fitting",
            D: "A seam used only in denim"
        },
        correct: "B"
    },
    {
        question: "In fabric production, what is 'warp'?",
        options: {
            A: "Threads running vertically in fabric",
            B: "Threads running horizontally",
            C: "The fabric's color pattern",
            D: "Fabric stretching technique"
        },
        correct: "A"
    },
    {
        question: "Which pattern-making tool is essential for adding seam allowances?",
        options: {
            A: "French curve",
            B: "Tracing wheel",
            C: "Ruler",
            D: "Pattern notcher"
        },
        correct: "B"
    },
    {
        question: "What does a pressing ham help with in garment construction?",
        options: {
            A: "Pressing curved seams and darts",
            B: "Cutting fabric",
            C: "Stitching seams",
            D: "Adding buttonholes"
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
    const quizName = "BIT-G";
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
    const quizName = "BIT-G";
    const resultsUrl = `/scorebitg.html?quiz=${quizName}&score=${score}&correct=${correctAnswers}&wrong=${incorrectAnswers}`;
    window.location.href = resultsUrl;
}

function showScoreboard() {
    const accuracy = ((correctAnswers / (correctAnswers + incorrectAnswers)) * 100).toFixed(2);
    alert(`Quiz Complete! Score: ${score}, Accuracy: ${accuracy}%`);
    submitScore();
}
