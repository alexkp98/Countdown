const days = document.getElementById("days");
const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");
const message = document.getElementById("message");
const christmasText = document.getElementById("christmas-text");
const newyearText = document.getElementById("newyear-text");
const countdownEl = document.getElementById("countdown");

let selectedEvent = 0;
let interval = null;

function startInterval() {
  if (interval) clearInterval(interval);
  interval = setInterval(updateCountdown, 1000);
}

function myFunction(eventValue) {
  selectedEvent = Number(eventValue);

  if (selectedEvent == 0) {
    // Switch to Christmas
    document.body.classList.remove("newyear");
    document.body.classList.add("christmas");

    // Snow ON, fireworks OFF
    document.getElementById("snow").style.display = "block";
    stopFireworks();

    // Reset text
    message.innerHTML = "Christmas Countdown";
    newyearText.classList.remove("show");
  } else {
    // Switch to New Year
    document.body.classList.remove("christmas");
    document.body.classList.add("newyear");

    // Snow OFF (only fireworks after timeout)
    document.getElementById("snow").style.display = "block";
    stopFireworks(); // ensure no old fireworks running yet
    newyearText.classList.remove("show");
    message.innerHTML = "New Year Countdown";
    countdownEl.classList.remove("hidden");
  }
  updateCountdown();
  startInterval();
}

function updateCountdown() {
  const currentYear = new Date().getFullYear();
  const now = new Date().getTime();

  const christmas = new Date(`December 25 ${currentYear} 00:00:00`).getTime();
  const newYear = new Date(`January 01 ${currentYear + 1} 00:00:00`).getTime(); // your test date

  const targetDate = selectedEvent == 0 ? christmas : newYear;
  const diff = targetDate - now;

  if (diff <= 0) {
    clearInterval(interval);
    days.innerHTML =
      hours.innerHTML =
      minutes.innerHTML =
      seconds.innerHTML =
        "00";

    christmasText.classList.remove("show");
    newyearText.classList.remove("show");

    if (selectedEvent === 0) {
      // Christmas finished
      message.innerHTML = "";
      document.body.classList.remove("newyear");
      document.body.classList.add("christmas");
      document.getElementById("snow").style.display = "block";
      stopFireworks();
      christmasText.classList.add("show");
      countdownEl.classList.add("hidden"); // hide timer after Christmas
    } else {
      // New Year finished
      message.innerHTML = "Happy New Year";
      document.body.classList.remove("christmas");
      document.body.classList.add("newyear");
      document.getElementById("snow").style.display = "none";
      startFireworks();
      newyearText.classList.add("show");
      countdownEl.classList.remove("hidden"); // keep timer visible if you want
    }

    return;
  }

  // When still counting down, make sure New Year text is hidden
  christmasText.classList.remove("show");
  newyearText.classList.remove("show");

  // Update countdown
  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const s = Math.floor((diff % (1000 * 60)) / 1000);

  days.innerHTML = d < 10 ? "0" + d : d;
  hours.innerHTML = h < 10 ? "0" + h : h;
  minutes.innerHTML = m < 10 ? "0" + m : m;
  seconds.innerHTML = s < 10 ? "0" + s : s;

  message.innerHTML =
    selectedEvent == 0 ? "Christmas Countdown" : "New Year Countdown";
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  const select = document.getElementById("select1");
  const now = new Date();
  const currentYear = now.getFullYear();
  const christmas = new Date(`December 25 ${currentYear} 00:00:00`);

  // myFunction(document.getElementById("select1").value);
  if (now > christmas) {
    select.value = "1"; // set dropdown visually
  } else {
    select.value = "0"; // Christmas
  }

  // Run your existing handler with that value
  myFunction(select.value);
  updateCountdown();
  startInterval();
});
