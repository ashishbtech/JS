let secretScrollNumber = parseInt(Math.random() * 100 + 1);

const castJutsu = document.querySelector('#subt');
const ninjaGuess = document.querySelector('#guessField');
const attemptSlot = document.querySelector('.guesses');
const remaining = document.querySelector('.lastResult');
const weakOrStrong = document.querySelector('.lowOrHi');
const startOver = document.querySelector('.resultParas');

const p = document.createElement('p');

let prevAttempt = [];
let numAttempt = 1;

let onMission = true;

if (onMission) {
  castJutsu.addEventListener('click', function (e) {
    e.preventDefault();
    const guess = parseInt(ninjaGuess.value);
    console.log(guess);
    validateGuess(guess);
  });
}

function validateGuess(guess) {
  if (isNaN(guess)) {
    alert('Please enter a valid scroll number');
  } else if (guess < 1) {
    alert('Please enter a number more than 1');
  } else if (guess > 100) {
    alert('Please enter a number less than 100');
  } else {
    prevAttempt.push(guess);
    if (numAttempt === 11) {
      displayGuess(guess);
      displayMessage(`Mission Failed. Secret scroll was ${secretScrollNumber}`);
      endMission();
    } else {
      displayGuess(guess);
      checkGuess(guess);
    }
  }
}

function checkGuess(guess) {
  if (guess === secretScrollNumber) {
    displayMessage(`You found the secret scroll!`);
    endMission();
  } else if (guess < secretScrollNumber) {
    displayMessage(`Genjutsu is TOOO weak`);
  } else if (guess > secretScrollNumber) {
    displayMessage(`Genjutsu is TOOO strong`);
  }
}

function displayGuess(guess) {
  ninjaGuess.value = '';
  attemptSlot.innerHTML += `${guess}, `;
  numAttempt++;
  remaining.innerHTML = `${11 - numAttempt} `;
}

function displayMessage(message) {
  weakOrStrong.innerHTML = `<h2>${message}</h2>`;
}

function endMission() {
  ninjaGuess.value = '';
  ninjaGuess.setAttribute('disabled', '');
  p.classList.add('button');
  p.innerHTML = `<h2 id="newMission">Start new Mission</h2>`;
  startOver.appendChild(p);
  onMission = false;
  newMission();
}

function newMission() {
  const newMissionButton = document.querySelector('#newMission');
  newMissionButton.addEventListener('click', function (e) {
    secretScrollNumber = parseInt(Math.random() * 100 + 1);
    prevAttempt = [];
    numAttempt = 1;
    attemptSlot.innerHTML = '';
    remaining.innerHTML = `${11 - numAttempt} `;
    ninjaGuess.removeAttribute('disabled');
    startOver.removeChild(p);

    onMission = true;
  });
}