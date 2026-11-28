// 1. الكمبيوتر يختار رقم عشوائي بين 1 و 100
const secretNumber = Math.floor(Math.random() * 100) + 1;

// 2. نجيب العناصر من الصفحة عن طريق الـ id
const guessInput = document.getElementById("guessInput");
const guessButton = document.getElementById("guessButton");
const message = document.getElementById("message");

// 3. لما نضغط الزر، نفحص التخمين
guessButton.addEventListener("click", function () {
  const guess = Number(guessInput.value);

  if (guess === secretNumber) {
    message.textContent = "Correct! You win!";
  } else if (guess < secretNumber) {
    message.textContent = "Too low, try again.";
  } else {
    message.textContent = "Too high, try again.";
  }
});