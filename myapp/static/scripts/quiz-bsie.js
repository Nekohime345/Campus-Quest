const questions = [
    // Easy Questions
    {
        question: "What does the term 'Lean Manufacturing' primarily focus on?",
        options: {
            A: "Maximizing waste",
            B: "Reducing waste",
            C: "Increasing costs",
            D: "Reducing quality"
        },
        correct: "B"
    },
    {
        question: "What is the primary goal of industrial engineering?",
        options: {
            A: "To manage natural resources",
            B: "To optimize systems and processes",
            C: "To develop new software programs",
            D: "To design residential buildings"
        },
        correct: "B"
    },
    {
        question: "Which tool is commonly used in industrial engineering to analyze and improve processes?",
        options: {
            A: "Microscope",
            B: "Time-motion study",
            C: "X-ray machine",
            D: "Stethoscope"
        },
        correct: "B"
    },
    {
        question: "In supply chain management, what does 'JIT' stand for?",
        options: {
            A: "Just In Time",
            B: "Job Inventory Tracking",
            C: "Joint Industry Team",
            D: "Journey in Transportation"
        },
        correct: "A"
    },
    {
        question: "Which chart is most commonly used to represent a project schedule?",
        options: {
            A: "Pie chart",
            B: "PERT chart",
            C: "Gantt chart",
            D: "Bar chart"
        },
        correct: "C"
    },
    {
        question: "What is the main focus of ergonomics in industrial engineering?",
        options: {
            A: "Enhancing comfort and efficiency",
            B: "Improving financial performance",
            C: "Reducing energy consumption",
            D: "Developing new technologies"
        },
        correct: "A"
    },
    {
        question: "Who is considered the father of scientific management?",
        options: {
            A: "Henry Ford",
            B: "Frederick Taylor",
            C: "Elton Mayo",
            D: "W. Edwards Deming"
        },
        correct: "B"
    },
    {
        question: "What does the acronym '5S' represent in workplace organization?",
        options: {
            A: "Sort, Set in Order, Shine, Standardize, Sustain",
            B: "Seek, Solve, Shine, Sort, Standardize",
            C: "Standardize, Support, Sustain, Shine, Simplify",
            D: "Sort, Solve, Support, Simplify, Sustain"
        },
        correct: "A"
    },
    {
        question: "Which analysis tool identifies the root cause of problems in a system?",
        options: {
            A: "Fishbone diagram",
            B: "Pareto chart",
            C: "Scatter plot",
            D: "Bar graph"
        },
        correct: "A"
    },
    {
        question: "What is the purpose of Six Sigma in industrial engineering?",
        options: {
            A: "To maximize employee satisfaction",
            B: "To reduce defects and improve quality",
            C: "To decrease project timelines",
            D: "To enhance energy efficiency"
        },
        correct: "B"
    },

    // Hard Questions
    {
        question: "What is the primary focus of Total Quality Management (TQM)?",
        options: {
            A: "Cost reduction",
            B: "Employee training",
            C: "Customer satisfaction",
            D: "Equipment maintenance"
        },
        correct: "C"
    },
    {
        question: "Which formula is used to calculate productivity?",
        options: {
            A: "Output/Input",
            B: "Input/Output",
            C: "Output - Input",
            D: "Input + Output"
        },
        correct: "A"
    },
    {
        question: "In operations research, what is the primary goal of linear programming?",
        options: {
            A: "To find the shortest path",
            B: "To optimize a given objective function",
            C: "To reduce inventory levels",
            D: "To maximize sales"
        },
        correct: "B"
    },
    {
        question: "Which method is used to analyze the flow of materials and identify bottlenecks in a process?",
        options: {
            A: "Value Stream Mapping",
            B: "Regression Analysis",
            C: "Control Charting",
            D: "Histogram Analysis"
        },
        correct: "A"
    },
    {
        question: "What does the Economic Order Quantity (EOQ) formula help determine?",
        options: {
            A: "The optimal order size to minimize costs",
            B: "The maximum inventory level",
            C: "The minimum production time",
            D: "The ideal staffing requirements"
        },
        correct: "A"
    },
    {
        question: "Which law explains the relationship between waiting time and system capacity?",
        options: {
            A: "Moore's Law",
            B: "Little's Law",
            C: "Murphy's Law",
            D: "Parkinson's Law"
        },
        correct: "B"
    },
    {
        question: "Which type of layout is commonly used in manufacturing facilities for high-volume production?",
        options: {
            A: "Process layout",
            B: "Fixed-position layout",
            C: "Product layout",
            D: "Hybrid layout"
        },
        correct: "C"
    },
    {
        question: "In supply chain management, what does the 'bullwhip effect' refer to?",
        options: {
            A: "Increased efficiency across the supply chain",
            B: "Fluctuations in inventory levels due to demand variability",
            C: "Reduction in supplier lead times",
            D: "Enhanced collaboration between partners"
        },
        correct: "B"
    },
    {
        question: "What does the Theory of Constraints (TOC) emphasize?",
        options: {
            A: "Maximizing employee satisfaction",
            B: "Identifying and addressing system bottlenecks",
            C: "Reducing environmental impact",
            D: "Increasing product variety"
        },
        correct: "B"
    },
    {
        question: "Which statistical tool is used to monitor process stability over time?",
        options: {
            A: "Control Chart",
            B: "Pareto Diagram",
            C: "Histogram",
            D: "Scatter Plot"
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
    const quizName = "BSIE";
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
    const quizName = "BSIE";
    const resultsUrl = `/scorebsie.html?quiz=${quizName}&score=${score}&correct=${correctAnswers}&wrong=${incorrectAnswers}`;
    window.location.href = resultsUrl;
}

function showScoreboard() {
    const accuracy = ((correctAnswers / (correctAnswers + incorrectAnswers)) * 100).toFixed(2);
    alert(`Quiz Complete! Score: ${score}, Accuracy: ${accuracy}%`);
    submitScore();
}
