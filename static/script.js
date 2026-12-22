const currentTime = document.getElementById("currentTime");
const timerActionButtons = document.getElementById("timerActionButtons");
let actualTime = 0;

async function getTime() {
  3;
  const startTime = new Date();
  const response = await fetch("/get_time");
  const data = await response.json();
  return { timestamp: data.timestamp, startTime: startTime };
}

function convertTime(timestamp) {
  const thisTime = new Date(timestamp * 1000);
  return thisTime;
}

async function timer() {
  const timestamp = await getTime();
  const actualTime = convertTime(timestamp.timestamp);
  if (actualTime.getHours() > 12) {
    actualTime.setHours(actualTime.getHours() - 12);
  }
  currentTime.innerHTML =
    actualTime.getHours() +
    ":" +
    actualTime.getMinutes() +
    ":" +
    actualTime.getSeconds();
}

setInterval(timer, 1000);

timerActionButtons.addEventListener("click", (event) => {
  if (event.target.id === "buttonStartTimer") {
    setInterval(() => {
      console.log(Date.now());
    }, 1000);
  }
});
