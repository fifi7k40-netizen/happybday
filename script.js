/* =====================================
PAGE NAVIGATION
===================================== */

function showPage(pageId) {

document.querySelectorAll(".page").forEach(page => {

page.classList.remove("active");

});

document.getElementById(pageId).classList.add("active");

window.scrollTo(0, 0);

}


/* =====================================
PASSCODE
===================================== */

const correctPasscode = "2005";

let enteredPasscode = "";

const digits = document.querySelectorAll(".digit");

const numberButtons = document.querySelectorAll(".number-button");

const clearButton = document.getElementById("clearButton");

const enterButton = document.getElementById("enterButton");

const passcodeMessage = document.getElementById("passcodeMessage");

const passcodePhoto = document.querySelector(".passcode-photo");


function updatePasscodeDisplay() {

digits.forEach((digit, index) => {

digit.textContent = enteredPasscode[index] ? "•" : "";

});

}


numberButtons.forEach(button => {

button.addEventListener("click", () => {

if (enteredPasscode.length < 4) {

enteredPasscode += button.dataset.number;

updatePasscodeDisplay();

}

});

});


clearButton.addEventListener("click", () => {

enteredPasscode = enteredPasscode.slice(0, -1);

passcodeMessage.textContent = "";

updatePasscodeDisplay();

});


enterButton.addEventListener("click", () => {

if (enteredPasscode === correctPasscode) {

passcodeMessage.textContent = "Correct ♡";

passcodePhoto.classList.add("unlocked");

setTimeout(() => {

showPage("giftPage");

}, 1800);

} else {

passcodeMessage.textContent =
"Hmm... try again, birthday boy ♡";

enteredPasscode = "";

updatePasscodeDisplay();

}

});


/* =====================================
GIFT SELECTION
===================================== */

const giftCards = document.querySelectorAll(".gift-card");

const giftCountDisplay = document.getElementById("giftCount");

const continueFromGifts =
document.getElementById("continueFromGifts");

let selectedGifts = [];

giftCards.forEach(card => {

card.addEventListener("click", () => {

const gift = card.dataset.gift;

if (card.classList.contains("selected")) {

card.classList.remove("selected");

selectedGifts = selectedGifts.filter(item => item !== gift);

} else {

if (selectedGifts.length >= 3) {

return;

}

selectedGifts.push(gift);

card.classList.add("selected");

}

giftCountDisplay.textContent = selectedGifts.length;

updateGiftAvailability();

if (selectedGifts.length === 3) {

continueFromGifts.classList.remove("hidden");

} else {

continueFromGifts.classList.add("hidden");

}

});

});


function updateGiftAvailability() {

giftCards.forEach(card => {

if (

selectedGifts.length >= 3 &&

!card.classList.contains("selected")

) {

card.classList.add("disabled");

} else {

card.classList.remove("disabled");

}

});

}


continueFromGifts.addEventListener("click", () => {

showPage("quizPage");

startQuiz();

});


/* =====================================
GIFT REVEALS
===================================== */

document.querySelectorAll(".back-to-gifts").forEach(button => {

button.addEventListener("click", () => {

showPage("giftPage");

});

});


/* =====================================
CONFETTI
===================================== */

function createConfetti() {

const container = document.getElementById("confettiContainer");

for (let i = 0; i < 100; i++) {

const piece = document.createElement("div");

piece.classList.add("confetti");

piece.style.left = Math.random() * 100 + "vw";

piece.style.animationDelay =
Math.random() * 2 + "s";

piece.style.background =
["#871313", "#5277b5", "#f5d8c8", "#f8eee5"]
[Math.floor(Math.random() * 4)];

piece.style.transform = `rotate(${Math.random() * 360}deg)`;

container.appendChild(piece);

}

}

createConfetti();


/* =====================================
GIFT CARD REVEAL BEHAVIOUR
===================================== */

giftCards.forEach(card => {

card.addEventListener("click", () => {

const gift = card.dataset.gift;

if (!selectedGifts.includes(gift)) {

return;

}

if (gift === "music") {

showPage("musicGift");

}

if (gift === "cake") {

showPage("cakeGift");

}

if (gift === "balloons") {

showPage("balloonGift");

}

if (gift === "kissy") {

showPage("kissyGift");

}

});

});


/* =====================================
QUIZ
===================================== */

const quizQuestions = [

{

question: "Who said I love you first?",

answers: ["Him", "Her"],

correct: 0

},

{

question: "Who initiated the first kiss?",

answers: ["Him", "Her"],

correct: 0

},

{

question: "Who's the freaky one?",

answers: ["Him", "Her"],

correct: 1

},

{

question: "Who spent their money on the other first?",

answers: ["Him", "Her"],

correct: 0

},

{

question: "Approximately, how many hours have you been alive?",

answers: ["184 000 hours", "190 000 hours"],

correct: 0

},

{

question: "Who's better at Mathematical Literacy?",

answers: ["Him", "Her", "Both"],

correct: 0

},

{

question: "Who made the first move?",

answers: ["Him", "Her"],

correct: 1

},

{

question: "Who loves you most?",

answers: ["Kefilwe", "Kefilwe"],

correct: 0

},

{

question: "What's the sport we both played in school?",

answers: ["Soccer", "Shot put", "Basketball"],

correct: 1

},

{

question: "Who has more back pains?",

answers: ["Him", "Her", "Both"],

correct: 0

},

{

question: "Who is the St☆rBoy?",

answers: ["The Weeknd", "Wizkid"],

correct: 0

}

];


let currentQuestion = 0;

let quizScore = 0;

let selectedAnswer = null;

const questionText = document.getElementById("questionText");

const answersContainer =
document.getElementById("answersContainer");

const questionNumber =
document.getElementById("questionNumber");

const nextQuestion =
document.getElementById("nextQuestion");


function startQuiz() {

currentQuestion = 0;

quizScore = 0;

selectedAnswer = null;

loadQuestion();

}


function loadQuestion() {

const question = quizQuestions[currentQuestion];

questionText.textContent = question.question;

questionNumber.textContent = currentQuestion + 1;

answersContainer.innerHTML = "";

selectedAnswer = null;

question.answers.forEach((answer, index) => {

const button = document.createElement("button");

button.classList.add("answer-option");

button.textContent = answer;

button.addEventListener("click", () => {

document
.querySelectorAll(".answer-option")
.forEach(option => {

option.classList.remove("selected");

});

button.classList.add("selected");

selectedAnswer = index;

});

answersContainer.appendChild(button);

});

}


nextQuestion.addEventListener("click", () => {

if (selectedAnswer === null) {

return;

}

if (

selectedAnswer ===

quizQuestions[currentQuestion].correct

) {

quizScore++;

}

currentQuestion++;

if (currentQuestion < quizQuestions.length) {

loadQuestion();

} else {

showQuizResult();

}

});


function showQuizResult() {

document.getElementById("finalScore").textContent =
`${quizScore}/11`;

const scoreMessage =
document.getElementById("scoreMessage");

if (quizScore === 11) {

scoreMessage.textContent =
"Perfect score. You really do know us. ♡";

} else if (quizScore >= 8) {

scoreMessage.textContent =
"Not bad, birthday boy. I suppose I'll keep you. ♡";

} else {

scoreMessage.textContent =
"We clearly need to spend more time together. 😭";

}

showPage("resultPage");

}


document
.getElementById("continueFromResult")
.addEventListener("click", () => {

showPage("messagesPage");

startMessages();

});


/* =====================================
ANIMATED MESSAGES
===================================== */

const messages = [

"You are wonderful ♡",

"I love you ♡",

"You make me happy ♡",

"Meeting you was the best thing ever ♡",

"You Rest You Rust 😭",

"Wang tlwepereza ♡",

"Keo frostana thata ♡",

"I love your mom a little more for giving me the boy I love most ♡"

];


let messageIndex = 0;

const animatedMessage =
document.getElementById("animatedMessage");

const continueFromMessages =
document.getElementById("continueFromMessages");


function startMessages() {

messageIndex = 0;

continueFromMessages.classList.add("hidden");

showNextMessage();

}


function showNextMessage() {

animatedMessage.style.animation = "none";

void animatedMessage.offsetWidth;

animatedMessage.style.animation =
"messagePop 0.7s ease";

animatedMessage.textContent =
messages[messageIndex];

messageIndex++;

if (messageIndex < messages.length) {

setTimeout(showNextMessage, 2300);

} else {

setTimeout(() => {

continueFromMessages.classList.remove("hidden");

}, 2300);

}

}


continueFromMessages.addEventListener("click", () => {

showPage("letterPage");

});


/* =====================================
LETTER
===================================== */

document
.getElementById("continueFromLetter")
.addEventListener("click", () => {

showPage("birthdayCakePage");

});


/* =====================================
BIRTHDAY CAKE
===================================== */

const birthdayCakePage =
document.getElementById("birthdayCakePage");

const finalBirthdayMessage =
document.getElementById("birthdayFinalMessage");

const restartButton =
document.getElementById("restartButton");

let candlesBlown = false;


birthdayCakePage.addEventListener("click", event => {

if (candlesBlown) {

return;

}

if (

event.target.closest("button")

) {

return;

}

candlesBlown = true;

birthdayCakePage.classList.add("blown-out");

document
.querySelector(".tap-instruction")
.classList.add("hidden");

finalBirthdayMessage.classList.remove("hidden");

restartButton.classList.remove("hidden");

});


/* =====================================
RESTART
===================================== */

restartButton.addEventListener("click", () => {

location.reload();

});