let timer;

let seconds = 0;
let minutes = 0;
let hours = 0;

let isRunning = false;

const display = document.getElementById("display");

const laps = document.getElementById("laps");

function updateDisplay(){

  let h = hours < 10 ? "0" + hours : hours;

  let m = minutes < 10 ? "0" + minutes : minutes;

  let s = seconds < 10 ? "0" + seconds : seconds;

  display.innerText = `${h}:${m}:${s}`;
}

document.getElementById("start").onclick = function(){

  if(!isRunning){

    isRunning = true;

    timer = setInterval(() => {

      seconds++;

      if(seconds === 60){

        seconds = 0;
        minutes++;
      }

      if(minutes === 60){

        minutes = 0;
        hours++;
      }

      updateDisplay();

    },1000);
  }
};

document.getElementById("pause").onclick = function(){

  clearInterval(timer);

  isRunning = false;
};

document.getElementById("reset").onclick = function(){

  clearInterval(timer);

  seconds = 0;
  minutes = 0;
  hours = 0;

  isRunning = false;

  updateDisplay();

  laps.innerHTML = "";
};

document.getElementById("lap").onclick = function(){

  if(isRunning){

    let li = document.createElement("li");

    li.innerText = "Lap : " + display.innerText;

    laps.appendChild(li);
  }
};

updateDisplay();