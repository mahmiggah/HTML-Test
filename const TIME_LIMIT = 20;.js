const TIME_LIMIT = 20;

let timePassed = 0;
let timeLeft = TIME_LIMIT;
let timerInterval = null;

// Format MM:SS
function formatTime(time) {
  const minutes = Math.floor(time / 60);
  let seconds = time % 60;

  if (seconds < 10) {
    seconds = `0${seconds}`;
  }

  return `${minutes}:${seconds}`;
}

// Inject HTML
document.getElementById("app").innerHTML = `
  <div class="base-timer">
    <svg class="base-timer__svg" viewBox="0 0 100 100">
      <g class="base-timer__circle">
        <circle class="base-timer__path-elapsed"
          cx="50" cy="50" r="45">
        </circle>
      </g>
    </svg>
    <span id="base-timer-label" class="base-timer__label">
      ${formatTime(timeLeft)}
    </span>
  </div>
`;

function startTimer() {
  timerInterval = setInterval(() => {
    timePassed += 1;
    timeLeft = TIME_LIMIT - timePassed;

    document.getElementById("base-timer-label").innerHTML =
      formatTime(timeLeft);

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
    }
  }, 1000);
}

startTimer();