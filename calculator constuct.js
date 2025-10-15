let myInterval;
let test = false; // false = stopped/paused, true = running
let h = 0;
let timerhours, timerminutes, timerseconds, space;
let startbutton,pausebutton,continuebutton,stopbutton;
function countdown() {
    timerhours = Number(document.getElementById("hour").value);
    timerminutes = Number(document.getElementById("minute").value);
    timerseconds = Number(document.getElementById("sec").value);
    space = document.getElementById("count");
    startbutton = document.getElementById("start");
    startbutton.disabled=false;
    space.innerHTML = `${String(timerhours).padStart(2, '0')}:${String(timerminutes).padStart(2, '0')}:${String(timerseconds).padStart(2, '0')}`;
    pausebutton = document.getElementById("zzz");
    continuebutton = document.getElementById("continue");
    stopbutton = document.getElementById("stop");
}

function myfunctionr() {
    if (h <= 0) {
        myStopFunction();
        console.log("Countdown finished!");
        alert("done");
        pausebutton.disabled=true;
        continuebutton.disabled=true;
        startbutton.disabled=false;
        stopbutton.disabled=true;
        startbutton.disabled=true;

    } else {
        timerhours=Math.floor(h / 3600);
        timerminutes=Math.floor((h % 3600) / 60);
        timerseconds=h % 60;
        space = document.getElementById("count");

        space.innerHTML = `${String(timerhours).padStart(2, '0')}:${String(timerminutes).padStart(2, '0')}:${String(timerseconds).padStart(2, '0')}`;
        h = h - 1;
    }
}
console.log()



function start() {
    if (test) return; // already running, don’t start again
    h= Math.floor(timerseconds)+ Math.floor(timerminutes*60)+ Math.floor(timerhours*3600);
    myInterval = setInterval(myfunctionr, 1000);
    test = true;
    pausebutton.disabled=false;
    startbutton.disabled=true;
    stopbutton.disabled=false;
}

function myStopFunction() {
    clearInterval(myInterval);
    test = false;
}

function stop() {
    clearInterval(myInterval);
    test = false;
    h=0;
    space.innerHTML = `00:00:00`;
    pausebutton.disabled=true;
    continuebutton.disabled=true;
    startbutton.disabled=false;
    stopbutton.disabled=true;
    timerhours = 0;
    timerminutes = 0;
    timerseconds = 0;
    
}

function pause() {
    if (!test) {
        console.log("Already paused or stopped");
    } else {
        clearInterval(myInterval);
        test = false;
        console.log("Paused");

        continuebutton.disabled=false;
        pausebutton.disabled=true;
    }
}

function continye() {
    if (test) {
        console.log("Already running");
    } else {
        myInterval = setInterval(myfunctionr, 1000);
        test = true;
        console.log("Resumed");
        continuebutton.disabled=true;
        pausebutton.disabled=false;
    }
}
