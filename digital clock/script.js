// ================================
// DIGITAL CLOCK
// ================================

function updateClock() {

    const now = new Date();

    let hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    // AM / PM
    const ampm = hours >= 12 ? "PM" : "AM";

    // Convert to 12-hour format
    hours = hours % 12;
    hours = hours === 0 ? 12 : hours;

    // Add leading zero
    const formattedHours = String(hours).padStart(2, "0");
    const formattedMinutes = String(minutes).padStart(2, "0");
    const formattedSeconds = String(seconds).padStart(2, "0");

    // Display time
    document.getElementById("hours").textContent = formattedHours;
    document.getElementById("minutes").textContent = formattedMinutes;
    document.getElementById("seconds").textContent = formattedSeconds;
    document.getElementById("ampm").textContent = ampm;

    // Display date
    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    document.getElementById("date").textContent =
        now.toLocaleDateString("en-US", options);
}

// Update clock every second
setInterval(updateClock, 1000);

// Run immediately
updateClock();


// ================================
// STOPWATCH
// ================================

let stopwatchInterval;
let elapsedTime = 0;
let running = false;


// Get stopwatch elements
const stopwatchHours = document.getElementById("stopwatch-hours");
const stopwatchMinutes = document.getElementById("stopwatch-minutes");
const stopwatchSeconds = document.getElementById("stopwatch-seconds");
const stopwatchMilliseconds =
    document.getElementById("stopwatch-milliseconds");


// Format stopwatch time
function updateStopwatch() {

    const milliseconds = elapsedTime % 1000;

    const totalSeconds = Math.floor(elapsedTime / 1000);

    const seconds = totalSeconds % 60;

    const totalMinutes = Math.floor(totalSeconds / 60);

    const minutes = totalMinutes % 60;

    const hours = Math.floor(totalMinutes / 60);


    stopwatchHours.textContent =
        String(hours).padStart(2, "0");

    stopwatchMinutes.textContent =
        String(minutes).padStart(2, "0");

    stopwatchSeconds.textContent =
        String(seconds).padStart(2, "0");

    stopwatchMilliseconds.textContent =
        String(Math.floor(milliseconds / 10)).padStart(2, "0");
}


// ================================
// START BUTTON
// ================================

document.getElementById("startBtn").addEventListener("click", function () {

    if (running) return;

    running = true;

    const startTime = Date.now() - elapsedTime;

    stopwatchInterval = setInterval(function () {

        elapsedTime = Date.now() - startTime;

        updateStopwatch();

    }, 10);

});


// ================================
// PAUSE BUTTON
// ================================

document.getElementById("pauseBtn").addEventListener("click", function () {

    if (!running) return;

    running = false;

    clearInterval(stopwatchInterval);

});


// ================================
// RESET BUTTON
// ================================

document.getElementById("resetBtn").addEventListener("click", function () {

    running = false;

    clearInterval(stopwatchInterval);

    elapsedTime = 0;

    updateStopwatch();

    document.getElementById("lapList").innerHTML = "";

});


// ================================
// LAP BUTTON
// ================================

document.getElementById("lapBtn").addEventListener("click", function () {

    if (!running) return;

    const lapTime = document.createElement("li");

    lapTime.textContent =
        `${stopwatchHours.textContent}:${stopwatchMinutes.textContent}:${stopwatchSeconds.textContent}.${stopwatchMilliseconds.textContent}`;

    document.getElementById("lapList").appendChild(lapTime);

});
// ================================
// DARK / LIGHT MODE
// ================================

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeToggle.textContent = "🌙 Dark Mode";
    } else {
        themeToggle.textContent = "☀️ Light Mode";
    }

});