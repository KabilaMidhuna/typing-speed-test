const paragraphs = [
    "The quick brown fox jumps over the lazy dog.",
    "JavaScript is a powerful language for web development.",
    "Practice typing daily to improve your speed and accuracy."
];

const paragraphElement = document.getElementById("paragraph");
const inputField = document.getElementById("input");
const timeElement = document.getElementById("time");
const wpmElement = document.getElementById("wpm");
const accuracyElement = document.getElementById("accuracy");
const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");

let timer = null;
let maxTime = 60;
let timeLeft = maxTime;
let charIndex = 0;
let mistakes = 0;
let isTyping = false;
let currentText = "";

function loadParagraph() {
    const randomIndex = Math.floor(Math.random() * paragraphs.length);
    currentText = paragraphs[randomIndex];
    paragraphElement.innerHTML = "";
    currentText.split("").forEach(char => {
        const span = document.createElement("span");
        span.innerText = char;
        paragraphElement.appendChild(span);
    });
}

function startTest() {
    if (isTyping) return; // prevent multiple intervals

    inputField.disabled = false;
    inputField.focus();

    timer = setInterval(updateTimer, 1000);
    isTyping = true;
}

function updateTimer() {
    if (timeLeft > 0) {
        timeLeft--;
        timeElement.innerText = timeLeft;
        calculateResults();
    } else {
        stopTest();
    }
}

function stopTest() {
    clearInterval(timer);
    inputField.disabled = true;
    isTyping = false;
}

function calculateResults() {
    let correctChars = charIndex - mistakes;

    let timeSpent = maxTime - timeLeft;
    let wpm = timeSpent > 0 
        ? Math.round((correctChars / 5) / (timeSpent / 60)) 
        : 0;

    wpmElement.innerText = wpm > 0 ? wpm : 0;

    let accuracy = charIndex > 0
        ? Math.round((correctChars / charIndex) * 100)
        : 100;

    accuracyElement.innerText = accuracy;
}

inputField.addEventListener("input", () => {
    const characters = paragraphElement.querySelectorAll("span");
    const typedChar = inputField.value.split("")[charIndex];

    if (!isTyping) {
        timer = setInterval(updateTimer, 1000);
        isTyping = true;
    }

    if (typedChar == null) {
        charIndex--;
        return;
    }

    if (typedChar === characters[charIndex].innerText) {
        characters[charIndex].classList.add("correct");
    } else {
        characters[charIndex].classList.add("incorrect");
        mistakes++;
    }

    charIndex++;

    // Stop when paragraph completed
    if (charIndex === currentText.length) {
        stopTest();
    }

    calculateResults();
});

function resetTest() {
    clearInterval(timer);

    timeLeft = maxTime;
    charIndex = 0;
    mistakes = 0;
    isTyping = false;

    timeElement.innerText = maxTime;
    wpmElement.innerText = 0;
    accuracyElement.innerText = 100;

    inputField.value = "";
    inputField.disabled = true;

    loadParagraph();
}

startBtn.addEventListener("click", startTest);
resetBtn.addEventListener("click", resetTest);

loadParagraph();