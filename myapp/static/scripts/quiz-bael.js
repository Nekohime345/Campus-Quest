const questions = [
    // Easy Questions
    {
        question: "What is the primary focus of English language studies?",
        options: {
            A: "Studying cultural traditions",
            B: "Analyzing language structure, use, and function",
            C: "Memorizing historical events",
            D: "Exploring mathematical theories"
        },
        correct: "B"
    },
    {
        question: "Which branch of linguistics focuses on sentence structure?",
        options: {
            A: "Phonetics",
            B: "Syntax",
            C: "Semantics",
            D: "Morphology"
        },
        correct: "B"
    },
    {
        question: "What does 'phonology' study in language?",
        options: {
            A: "Word formation",
            B: "Sentence construction",
            C: "Sound systems",
            D: "Language history"
        },
        correct: "C"
    },
    {
        question: "Which of these is an example of a morpheme?",
        options: {
            A: "A complete sentence",
            B: "The root word 'run'",
            C: "An entire paragraph",
            D: "A specific phoneme"
        },
        correct: "B"
    },
    {
        question: "What does 'semantics' study in linguistics?",
        options: {
            A: "The meaning of words and sentences",
            B: "The arrangement of sounds",
            C: "The history of languages",
            D: "The physical production of speech"
        },
        correct: "A"
    },
    {
        question: "What is the term for the smallest unit of sound in a language?",
        options: {
            A: "Phoneme",
            B: "Morpheme",
            C: "Syntax",
            D: "Grapheme"
        },
        correct: "A"
    },
    {
        question: "Who is credited with the development of transformational grammar?",
        options: {
            A: "Ferdinand de Saussure",
            B: "Noam Chomsky",
            C: "Edward Sapir",
            D: "Leonard Bloomfield"
        },
        correct: "B"
    },
    {
        question: "What is the study of how language is used in social contexts called?",
        options: {
            A: "Phonetics",
            B: "Pragmatics",
            C: "Morphology",
            D: "Lexicography"
        },
        correct: "B"
    },
    {
        question: "Which skill is NOT part of the core language skills?",
        options: {
            A: "Listening",
            B: "Speaking",
            C: "Dancing",
            D: "Reading"
        },
        correct: "C"
    },
    {
        question: "What does 'linguistic competence' refer to?",
        options: {
            A: "The ability to guess word meanings",
            B: "The innate ability to understand and produce language",
            C: "The physical ability to write quickly",
            D: "The knowledge of multiple languages"
        },
        correct: "B"
    },

    // Hard Questions
    {
        question: "What is the primary focus of sociolinguistics?",
        options: {
            A: "The mechanics of speech production",
            B: "The relationship between language and society",
            C: "The evolution of language families",
            D: "The translation of ancient texts"
        },
        correct: "B"
    },
    {
        question: "What does the Sapir-Whorf Hypothesis suggest?",
        options: {
            A: "Language influences thought and perception",
            B: "Language evolves independently of culture",
            C: "Grammar rules are universal",
            D: "Speech and writing are interchangeable"
        },
        correct: "A"
    },
    {
        question: "Which branch of linguistics examines word formation and structure?",
        options: {
            A: "Semantics",
            B: "Morphology",
            C: "Pragmatics",
            D: "Phonology"
        },
        correct: "B"
    },
    {
        question: "What is the focus of corpus linguistics?",
        options: {
            A: "Studying dead languages",
            B: "Analyzing large collections of real-world language data",
            C: "Creating fictional languages",
            D: "Improving phonetic transcription methods"
        },
        correct: "B"
    },
    {
        question: "Which theory proposes that children are born with an innate ability for language acquisition?",
        options: {
            A: "Behaviorism",
            B: "Nativist Theory",
            C: "Constructivism",
            D: "Social Interaction Theory"
        },
        correct: "B"
    },
    {
        question: "What is a dialect?",
        options: {
            A: "A completely new language",
            B: "A variation of a language specific to a region or group",
            C: "A type of syntax rule",
            D: "A form of phonetic transcription"
        },
        correct: "B"
    },
    {
        question: "What is the term for words that have the same spelling but different meanings?",
        options: {
            A: "Synonyms",
            B: "Homonyms",
            C: "Antonyms",
            D: "Homophones"
        },
        correct: "B"
    },
    {
        question: "Which area of linguistics deals with the historical development of languages?",
        options: {
            A: "Phonology",
            B: "Syntax",
            C: "Historical Linguistics",
            D: "Pragmatics"
        },
        correct: "C"
    },
    {
        question: "What is the focus of applied linguistics?",
        options: {
            A: "Theoretical models of syntax",
            B: "Practical applications of language study in real-world problems",
            C: "Analyzing poetry and prose",
            D: "Preserving endangered languages"
        },
        correct: "B"
    },
    {
        question: "What is the term for the use of two languages within a single conversation or sentence?",
        options: {
            A: "Code-switching",
            B: "Language borrowing",
            C: "Transliteration",
            D: "Diglossia"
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
    const quizName = "BAEL";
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
    const quizName = "BAEL";
    const resultsUrl = `/scorebael.html?quiz=${quizName}&score=${score}&correct=${correctAnswers}&wrong=${incorrectAnswers}`;
    window.location.href = resultsUrl;
}

function showScoreboard() {
    const accuracy = ((correctAnswers / (correctAnswers + incorrectAnswers)) * 100).toFixed(2);
    alert(`Quiz Complete! Score: ${score}, Accuracy: ${accuracy}%`);
    submitScore();
}