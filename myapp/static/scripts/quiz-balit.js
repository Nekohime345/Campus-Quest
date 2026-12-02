const questions = [
    // Easy Questions
    {
        question: "What is the primary purpose of literary analysis?",
        options: {
            A: "Understanding cultural and historical contexts",
            B: "Exploring themes and meanings in texts",
            C: "Memorizing literary terms",
            D: "Writing biographies of authors"
        },
        correct: "B"
    },
    {
        question: "Who is known as the 'Bard of Avon'?",
        options: {
            A: "Geoffrey Chaucer",
            B: "William Shakespeare",
            C: "John Milton",
            D: "Charles Dickens"
        },
        correct: "B"
    },
    {
        question: "What is an allegory in literature?",
        options: {
            A: "A symbolic narrative conveying deeper meanings",
            B: "A comparison without using 'like' or 'as'",
            C: "A collection of unrelated poems",
            D: "A text focused on factual information"
        },
        correct: "A"
    },
    {
        question: "Which period in literature is characterized by themes of reason and order?",
        options: {
            A: "Romantic",
            B: "Renaissance",
            C: "Neoclassical",
            D: "Modernist"
        },
        correct: "C"
    },
    {
        question: "What is the primary theme of George Orwell's '1984'?",
        options: {
            A: "Freedom of expression",
            B: "The dangers of totalitarianism",
            C: "Economic equality",
            D: "Environmental degradation"
        },
        correct: "B"
    },
    {
        question: "What does 'foreshadowing' mean in literature?",
        options: {
            A: "A hint or clue about future events in a story",
            B: "A direct summary of the plot",
            C: "A character's inner thoughts",
            D: "A sudden twist in the narrative"
        },
        correct: "A"
    },
    {
        question: "Who wrote 'The Waste Land'?",
        options: {
            A: "T.S. Eliot",
            B: "Ezra Pound",
            C: "James Joyce",
            D: "Virginia Woolf"
        },
        correct: "A"
    },
    {
        question: "What is the main focus of postcolonial literature?",
        options: {
            A: "Exploring the effects of colonialism",
            B: "Highlighting ancient myths",
            C: "Critiquing industrialism",
            D: "Studying modern technology"
        },
        correct: "A"
    },
    {
        question: "Which literary movement emphasized the beauty of nature and the human spirit?",
        options: {
            A: "Romanticism",
            B: "Realism",
            C: "Symbolism",
            D: "Expressionism"
        },
        correct: "A"
    },
    {
        question: "What is a sonnet traditionally composed of?",
        options: {
            A: "14 lines of poetry",
            B: "A narrative of 12 chapters",
            C: "A prose analysis",
            D: "An epic storyline"
        },
        correct: "A"
    },

    // Hard Questions
    {
        question: "What is 'stream of consciousness' in literature?",
        options: {
            A: "A narrative style that imitates natural thought flow",
            B: "A structured argument about the text",
            C: "A chronological recount of events",
            D: "A poetic device for emphasis"
        },
        correct: "A"
    },
    {
        question: "Which work is an example of Gothic literature?",
        options: {
            A: "Frankenstein by Mary Shelley",
            B: "Pride and Prejudice by Jane Austen",
            C: "The Iliad by Homer",
            D: "Dubliners by James Joyce"
        },
        correct: "A"
    },
    {
        question: "Which term describes a literary work that uses humor to critique society?",
        options: {
            A: "Satire",
            B: "Tragedy",
            C: "Fable",
            D: "Parody"
        },
        correct: "A"
    },
    {
        question: "Who wrote 'Things Fall Apart'?",
        options: {
            A: "Chinua Achebe",
            B: "Ngugi wa Thiong'o",
            C: "Wole Soyinka",
            D: "Ben Okri"
        },
        correct: "A"
    },
    {
        question: "What is the primary focus of feminist literary criticism?",
        options: {
            A: "Examining gender roles and women's representation in texts",
            B: "Critiquing economic systems",
            C: "Studying male protagonists exclusively",
            D: "Analyzing historical contexts"
        },
        correct: "A"
    },
    {
        question: "What is 'bildungsroman' in literature?",
        options: {
            A: "A coming-of-age story",
            B: "A collection of poems",
            C: "A critique of political systems",
            D: "A historical biography"
        },
        correct: "A"
    },
    {
        question: "Which poet is known for the collection 'Leaves of Grass'?",
        options: {
            A: "Walt Whitman",
            B: "Emily Dickinson",
            C: "Robert Frost",
            D: "William Blake"
        },
        correct: "A"
    },
    {
        question: "Which novel is considered a cornerstone of modernist literature?",
        options: {
            A: "Ulysses by James Joyce",
            B: "Wuthering Heights by Emily Brontë",
            C: "The Great Gatsby by F. Scott Fitzgerald",
            D: "Beowulf"
        },
        correct: "A"
    },
    {
        question: "What is intertextuality in literary studies?",
        options: {
            A: "The shaping of a text's meaning by another text",
            B: "The critique of an author's personal life",
            C: "A summary of the story",
            D: "A narrative within a narrative"
        },
        correct: "A"
    },
    {
        question: "What is the significance of epics in literature?",
        options: {
            A: "They recount heroic deeds and cultural values",
            B: "They are short and humorous tales",
            C: "They critique modern lifestyles",
            D: "They focus exclusively on romantic themes"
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
    const quizName = "BALIT";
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
    const quizName = "BALIT";
    const resultsUrl = `/scorebalit.html?quiz=${quizName}&score=${score}&correct=${correctAnswers}&wrong=${incorrectAnswers}`;
    window.location.href = resultsUrl;
}

function showScoreboard() {
    const accuracy = ((correctAnswers / (correctAnswers + incorrectAnswers)) * 100).toFixed(2);
    alert(`Quiz Complete! Score: ${score}, Accuracy: ${accuracy}%`);
    submitScore();
}