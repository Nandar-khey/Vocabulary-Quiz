const questions = [
  {
    question: '"မင်္ဂလာပါ" ဆိုတာ အင်္ဂလိပ်လို ဘာလဲ?',
    options: ['hello', 'goodbye', 'thank you', 'please'],
    correctIndex: 0,
  },
  {
    question: '"goodbye" ဆိုတာ မြန်မာလို ဘာလဲ?',
    options: ['နှုတ်ခွန်းဆက်ပါတယ်', 'မင်္ဂလာပါ', 'ကျေးဇူးတင်ပါတယ်', 'ကောင်းပါတယ်'],
    correctIndex: 0,
  },
  {
    question: '"thank you" ဆိုတာ မြန်မာလို ဘာလဲ?',
    options: ['ကျေးဇူးတင်ပါတယ်', 'မင်္ဂလာပါ', 'ဟုတ်ပါတယ်', 'ကောင်းပါတယ်'],
    correctIndex: 0,
  },
  {
    question: '"one" ဆိုတာ မြန်မာလို ဘာလဲ?',
    options: ['တစ်', 'နှစ်', 'သုံး', 'လေး'],
    correctIndex: 0,
  },
  {
    question: '"နှစ်" ဆိုတာ အင်္ဂလိပ်လို ဘာလဲ?',
    options: ['one', 'two', 'three', 'four'],
    correctIndex: 1,
  },
  {
    question: '"three" ဆိုတာ မြန်မာလို ဘာလဲ?',
    options: ['တစ်', 'နှစ်', 'သုံး', 'လေး'],
    correctIndex: 2,
  },
  {
    question: '"red" ဆိုတာ မြန်မာလို ဘာလဲ?',
    options: ['အနီ', 'အပြာ', 'အစိမ်း', 'အဝါ'],
    correctIndex: 0,
  },
  {
    question: '"အပြာ" ဆိုတာ အင်္ဂလိပ်လို ဘာလဲ?',
    options: ['red', 'blue', 'green', 'yellow'],
    correctIndex: 1,
  },
  {
    question: '"green" ဆိုတာ မြန်မာလို ဘာလဲ?',
    options: ['အနီ', 'အပြာ', 'အစိမ်း', 'အဝါ'],
    correctIndex: 2,
  },
  {
    question: '"အဝါ" ဆိုတာ အင်္ဂလိပ်လို ဘာလဲ?',
    options: ['red', 'blue', 'green', 'yellow'],
    correctIndex: 3,
  },
];

const TOTAL_QUESTIONS = questions.length;

const welcomeScreen = document.getElementById('welcome-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');

const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');

const scoreDisplay = document.getElementById('score-display');
const questionCounter = document.getElementById('question-counter');
const questionText = document.getElementById('question-text');
const feedback = document.getElementById('feedback');
const answerButtons = document.querySelectorAll('.btn-answer');

const finalScore = document.getElementById('final-score');
const finalMessage = document.getElementById('final-message');
const progressFill = document.getElementById('progress-fill');

let currentQuestionIndex = 0;
let score = 0;
let answered = false;

function showScreen(screen) {
  welcomeScreen.classList.add('hidden');
  quizScreen.classList.add('hidden');
  resultsScreen.classList.add('hidden');
  screen.classList.remove('hidden');
}

function updateScoreDisplay() {
  scoreDisplay.textContent = `ရမှတ်: ${score} / ${TOTAL_QUESTIONS}`;
}

function loadQuestion() {
  const q = questions[currentQuestionIndex];
  answered = false;

  questionCounter.textContent = `မေးခွန်း ${currentQuestionIndex + 1} / ${TOTAL_QUESTIONS}`;
  questionText.textContent = q.question;
  progressFill.style.width = `${((currentQuestionIndex + 1) / TOTAL_QUESTIONS) * 100}%`;

  answerButtons.forEach((btn, index) => {
    btn.querySelector('.answer-option').textContent = q.options[index];
    btn.disabled = false;
    btn.classList.remove('correct', 'wrong');
  });

  feedback.textContent = '';
  feedback.className = 'feedback hidden';
  nextBtn.classList.add('hidden');
}

function handleAnswerClick(event) {
  if (answered) return;

  const selectedIndex = Number(event.currentTarget.dataset.index);
  const q = questions[currentQuestionIndex];
  const isCorrect = selectedIndex === q.correctIndex;

  answered = true;

  answerButtons.forEach((btn, index) => {
    btn.disabled = true;
    if (index === q.correctIndex) {
      btn.classList.add('correct');
    } else if (index === selectedIndex && !isCorrect) {
      btn.classList.add('wrong');
    }
  });

  feedback.classList.remove('hidden');

  if (isCorrect) {
    score += 1;
    feedback.textContent = 'မှန်ပါတယ်! ✓';
    feedback.classList.add('correct');
  } else {
    const correctAnswer = q.options[q.correctIndex];
    feedback.textContent = `မှားပါတယ်။ မှန်တဲ့အဖြေ: ${correctAnswer}`;
    feedback.classList.add('wrong');
  }

  updateScoreDisplay();
  nextBtn.classList.remove('hidden');

  if (currentQuestionIndex === TOTAL_QUESTIONS - 1) {
    nextBtn.textContent = 'ရလဒ် ကြည့်မည်';
  } else {
    nextBtn.textContent = 'နောက်မေးခွန်း';
  }
}

function showResults() {
  finalScore.textContent = `${score} / ${TOTAL_QUESTIONS}`;

  if (score >= 8) {
    finalMessage.textContent = 'ကောင်းပါတယ်! ဆက်လက် လေ့ကျင့်ပါ!';
  } else if (score >= 5) {
    finalMessage.textContent = 'ကောင်းပါတယ်! နောက်တစ်ခါ ထပ်ကြိုးစားပါ!';
  } else {
    finalMessage.textContent = 'စိတ်မပျက်ပါနဲ့! ထပ်လေ့ကျင့်ကြည့်ပါ!';
  }

  showScreen(resultsScreen);
}

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  updateScoreDisplay();
  loadQuestion();
  showScreen(quizScreen);
}

function nextQuestion() {
  if (currentQuestionIndex < TOTAL_QUESTIONS - 1) {
    currentQuestionIndex += 1;
    loadQuestion();
  } else {
    showResults();
  }
}

function restartQuiz() {
  showScreen(welcomeScreen);
}

startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', restartQuiz);

answerButtons.forEach((btn) => {
  btn.addEventListener('click', handleAnswerClick);
});
