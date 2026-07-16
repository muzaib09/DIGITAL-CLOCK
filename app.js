// Global variables
let hours = document.getElementById("hours");
let minutes = document.getElementById("minutes");
let seconds = document.getElementById("seconds");
let period = document.getElementById("ampm");
let dd = document.getElementById("date");
let days = [`Sunday`,`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`]
let months = [`January`, `February`, `March`, `April`, `May`, `June`, `July`, `August`, `September`, `October`, `November`, `December`]

// main function
function updateClock() {
  // time variables
  let now = new Date();
  let currentHours = now.getHours();
  let currentMinutes = now.getMinutes();
  let currentSecond = now.getSeconds();

  // am/pm condition
  if (currentHours >= 12) {
    period.innerHTML = "PM";
  } else {
    period.innerHTML = "AM";
  }

  // 12 hour formate
  if (currentHours > 12) {
    currentHours -= 12;
  }

  // 0 hour to 12 
  if (currentHours === 0) {
    currentHours = 12
  }

  // double digits for hour/min/sec
  if (currentSecond < 10) {
    currentSecond = "0" + currentSecond;
  }
  if (currentMinutes < 10) {
    currentMinutes = "0" + currentMinutes;
  }
  if (currentHours < 10) {
    currentHours = "0" + currentHours;
  }

  // calling date method
  hours.innerHTML = currentHours;
  minutes.innerHTML = currentMinutes;
  seconds.innerHTML = currentSecond;
  dd.innerHTML = days[now.getDay()] + " • " + months[now.getMonth()] + " "+ now.getDate() + ", " + now.getFullYear();
}

updateClock();
setInterval(updateClock, 1000);
