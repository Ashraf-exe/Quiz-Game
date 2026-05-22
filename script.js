// DOM Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

const quizQuestions = [
  {
    question: "What is the capital of France?",
    answers: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false },
    ],
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: false },
    ],
  },
  {
    question: "What is the largest ocean on Earth?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
    ],
  },
  {
    question: "Which of these is NOT a programming language?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Banana", correct: true },
      { text: "JavaScript", correct: false },
    ],
  },
  {
    question: "What is the chemical symbol for gold?",
    answers: [
      { text: "Go", correct: false },
      { text: "Gd", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false },
    ],
  },
];

// QUIZ STATE VARS
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// event listeners
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz() {
  // reset vars
  currentQuestionIndex = 0;
  score = 0;
  scoreSpan.textContent = 0;

  startScreen.classList.remove("active");
  quizScreen.classList.add("active");

  showQuestion();
}

function showQuestion() {
  // reset state
  answersDisabled = false;

  const currentQuestion = quizQuestions[currentQuestionIndex];

  currentQuestionSpan.textContent = currentQuestionIndex + 1;

  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progressBar.style.width = progressPercent + "%";

  questionText.textContent = currentQuestion.question;

  answersContainer.innerHTML = "";

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");

    // what is dataset? it's a property of the button element that allows you to store custom data
    button.dataset.correct = answer.correct;

    button.addEventListener("click", selectAnswer);

    answersContainer.appendChild(button);
  });
}

function selectAnswer(event) {
  // optimization check
  if (answersDisabled) return;

  answersDisabled = true;

  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct === "true";

  // Here Array.from() is used to convert the NodeList returned by answersContainer.children into an array, this is because the NodeList is not an array and we need to use the forEach method
  Array.from(answersContainer.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else if (button === selectedButton) {
      button.classList.add("incorrect");
    }
  });

  if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
  }

  setTimeout(() => {
    currentQuestionIndex++;

    // check if there are more questions or if the quiz is over
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 1000);
}

function showResults() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");
// কুইজ শেষে পুরো স্ক্রিন (ডান দিকসহ) বাবলে ভরিয়ে দেওয়ার জন্য উন্নত কোড:
    for (let i = 0; i < 10; i++) {
        const resultBubble = document.createElement('div');
        resultBubble.classList.add('bubble');
        
        let randomLeft;
        if (i % 2 === 0) {
            // জোড় সংখ্যার বাবলগুলো স্ক্রিনের ডান হাফে তৈরি হবে (৫০% থেকে ৯৪%)
            randomLeft = 50 + (Math.random() * 44); 
        } else {
            // বিজোড় সংখ্যার বাবলগুলো স্ক্রিনের বাম হাফে তৈরি হবে (৫% থেকে ৫০%)
            randomLeft = 5 + (Math.random() * 45);
        }
        
        resultBubble.style.left = randomLeft + '%'; 
        resultBubble.style.top = (Math.random() * 85) + '%';
        
        document.body.appendChild(resultBubble);
    }
    
  finalScoreSpan.textContent = score;

  const percentage = (score / quizQuestions.length) * 100;

  if (percentage === 100) {
    resultMessage.textContent = "Perfect! You're a genius!";
  } else if (percentage >= 80) {
    resultMessage.textContent = "Great job! You know your stuff!";
  } else if (percentage >= 60) {
    resultMessage.textContent = "Good effort! Keep learning!";
  } else if (percentage >= 40) {
    resultMessage.textContent = "Not bad! Try again to improve!";
  } else {
    resultMessage.textContent = "Keep studying! You'll get better!";
  }
}

function restartQuiz() {
  resultScreen.classList.remove("active");

  startQuiz();
}
// Function to burst bubbles and create stars on click
// Function to burst bubbles and create stars on click
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('bubble')) {
        const bubble = e.target;
        
        // বাবলের পজিশন নেওয়া
        const rect = bubble.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2 + window.scrollX;
        const centerY = rect.top + rect.height / 2 + window.scrollY;

        // ৫টি স্টার তৈরি করার লুপ
        for (let i = 0; i < 5; i++) {
            const star = document.createElement('div');
            star.classList.add('star-particle');
            star.innerHTML = '★'; 
            
            star.style.left = `${centerX}px`;
            star.style.top = `${centerY}px`;

            const angle = (i * 72) * (Math.PI / 180); 
            const distance = 40 + Math.random() * 40; 
            const x = Math.cos(angle) * distance;
            const y = Math.sin(angle) * distance;

            star.style.setProperty('--x', `${x}px`);
            star.style.setProperty('--y', `${y}px`);

            document.body.appendChild(star);

            // অ্যানিমেশন শেষ হলে স্টারটি স্ক্রিন থেকে রিমুভ করে দেওয়া
            setTimeout(() => {
                star.remove();
            }, 600);
        }

      // বাবলকে সাথে সাথে গায়েব করার কোড
        bubble.style.display = 'none';
        bubble.remove();

        // 🔥 বাবল ফেটে যাওয়ার সাথে সাথেই স্ক্রিনে আরেকটি নতুন বাবল তৈরি করার কোড:
        const newBubble = document.createElement('div');
        newBubble.classList.add('bubble');
        // বাবলটিকে স্ক্রিনের যেকোনো এলোমেলো (Random) জায়গায় দেখানোর জন্য:
        newBubble.style.left = Math.random() * 92 + '%';
        newBubble.style.top = Math.random() * 85 + '%';
        
        // বাবলটিকে গেমের স্ক্রিনে যুক্ত করা
        document.body.appendChild(newBubble);
    }  
});