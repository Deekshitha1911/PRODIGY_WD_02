let timer;
let startTime = 0;
let elapsedTime = 0;
let isRunning = false;

const display = document.getElementById("display");
const startBtn = document.getElementById("start");
const pauseBtn = document.getElementById("pause");
const resetBtn = document.getElementById("reset");
const lapBtn = document.getElementById("lap");
const laps = document.getElementById("laps");

function updateDisplay() {
  let time = elapsedTime + (isRunning ? Date.now() - startTime : 0);

  let hrs = Math.floor(time / 3600000);
  let mins = Math.floor((time % 3600000) / 60000);
  let secs = Math.floor((time % 60000) / 1000);
  let ms = time % 1000;

  display.textContent =
    `${hrs.toString().padStart(2, '0')}:` +
    `${mins.toString().padStart(2, '0')}:` +
    `${secs.toString().padStart(2, '0')}.` +
    `${ms.toString().padStart(3, '0')}`;
}

startBtn.addEventListener("click", () => {
  if (!isRunning) {
    startTime = Date.now();
    timer = setInterval(updateDisplay, 10); // updates every 10ms
    isRunning = true;
  }
});

pauseBtn.addEventListener("click", () => {
  if (isRunning) {
    elapsedTime += Date.now() - startTime;
    clearInterval(timer);
    isRunning = false;
  }
});

resetBtn.addEventListener("click", () => {
  clearInterval(timer);
  isRunning = false;
  elapsedTime = 0;
  startTime = 0;
  display.textContent = "00:00:00.000";
  laps.innerHTML = "";
});

lapBtn.addEventListener("click", () => {
  if (isRunning) {
    let lapTime = display.textContent;
    let li = document.createElement("li");
    li.textContent = `Lap: ${lapTime}`;
    laps.appendChild(li);
  }
});
