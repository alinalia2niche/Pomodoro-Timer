
document.getElementById("brightness-moon").addEventListener("mouseover", function(){
    document.getElementById("brightness-moon").classList.add("fa-beat");
});
document.getElementById("brightness-moon").addEventListener("mouseout", function(){
    document.getElementById("brightness-moon").classList.remove("fa-beat");
});
document.getElementById("brightness-sun").addEventListener("mouseover", function(){
    document.getElementById("brightness-sun").classList.add("fa-beat");
});
document.getElementById("brightness-sun").addEventListener("mouseout", function(){
    document.getElementById("brightness-sun").classList.remove("fa-beat");
});

// document.getElementById("music-icon").addEventListener("mouseover", function(){
//     document.getElementById("music-icon").classList.add("fa-beat");
// });
// document.getElementById("music-icon").addEventListener("mouseout", function(){
//     document.getElementById("music-icon").classList.remove("fa-beat");
// });

document.body.style.backgroundColor = "rgb(230, 49, 151)";


//everything turns dark
document.getElementById("brightness-moon").addEventListener("click", darkMode);

//everything turns bright
document.getElementById("brightness-sun").addEventListener("click", lightMode);

//music
document.getElementById("brightness-sun").addEventListener("click", musicSettings);

function musicSettings(){

}

//everything turns dark
function darkMode(){   
    document.getElementById("brightness-sun").style.display="flex";
    document.getElementById("brightness-sun").style.color = "rgb(230, 49, 151)";
    document.getElementById("brightness-moon").style.display="none";
    document.body.style.backgroundColor = "rgb(77, 17, 50)";
    document.getElementById("options").style.color = "rgb(33, 3, 18)";
    document.getElementById("title").style.color = "rgb(26, 2, 14)";
    document.getElementById("text").style.backgroundColor = "rgb(107, 38, 75)";
    document.getElementById("options").style.backgroundColor = "rgb(107, 38, 75)";
    document.getElementById("options").style.borderColor = "rgb(32, 3, 19)";
    document.querySelectorAll(".input-question").forEach(function(element){
        element.style.backgroundColor = "rgb(71, 21, 44)";
        element.style.color = "rgb(153, 93, 127)";
        element.style.caretColor = "rgb(60, 11, 38)";
    })
    document.getElementById("start-button").style.color = "rgb(36, 4, 23)";
    document.getElementById("start-button").style.backgroundColor = "rgb(87, 26, 61)";
    document.getElementById("timer-start-button").style.backgroundColor = "rgb(94, 24, 69)";
    document.getElementById("timer-start-button").style.color = "rgb(41, 3, 33)"
    document.getElementById("progress-bar").style.backgroundColor = "rgb(127, 127, 127)";
    document.getElementById("barbar").style.backgroundColor = "rgb(50, 0, 60)";
    //document.getElementById("music-icon").style.color = "rgb(230, 49, 151)";
};

//everything turns bright
function lightMode(){
    document.getElementById("brightness-moon").style.display="flex";
    document.getElementById("brightness-sun").style.display="none";
    document.body.style.backgroundColor = "rgb(230, 49, 151)";
    document.getElementById("options").style.color = "rgb(112, 29, 71)";
    document.getElementById("title").style.color = "rgb(116, 18, 74)";
    document.getElementById("text").style.backgroundColor = "rgb(243, 161, 208)";
    document.getElementById("options").style.backgroundColor = "rgb(243, 161, 208)";
    document.getElementById("options").style.backgroundColor = "rgb(243, 161, 208)";
    document.getElementById("options").style.borderColor = "rgb(163, 0, 92)";
    document.querySelectorAll(".input-question").forEach(function(element){
        element.style.backgroundColor = "rgb(255, 199, 226)";
        element.style.color = "rgb(175, 36, 115)"
        element.style.caretColor = "rgb(150, 68, 114)"
    })
    document.getElementById("start-button").style.color = "rgb(255, 166, 217)";
    document.getElementById("start-button").style.backgroundColor = "rgb(175, 36, 115)";
    document.getElementById("timer-start-button").style.backgroundColor = "rgb(236, 0, 154)";
    document.getElementById("timer-start-button").style.color = "rgb(124, 0, 97)";
    document.getElementById("progress-bar").style.backgroundColor = "rgb(255, 215, 251)";
    document.getElementById("barbar").style.backgroundColor = "rgb(149, 0, 112)";
    //document.getElementById("music-icon").style.color = "rgb(63, 8, 39)";
};  


document.getElementById("start-button").onclick = start;

function start(){
    totalElapsedSeconds = 0;
    if(document.getElementById("time").value == "" || document.getElementById("break").value == "" || document.getElementById("cycle").value == ""){
        window.alert("Please fill in the required information!");
    }
    else if(document.getElementById("time").value < 1 || document.getElementById("break").value < 1 || document.getElementById("cycle").value < 1){
        window.alert("Please include all positive numbers!")
    }
    else if(document.getElementById("cycle").value > 4){
        window.alert("Please don't include more than four cycles.")
    }
    else{
        document.getElementById("timer").style.display = "flex"; //showing the timer
        document.getElementById("timer-title").style.display = "flex";
        document.getElementById("timer-start-button").style.display = "flex";
        document.getElementById("timer-start-button").textContent = "Start Timer!";
        document.getElementById("timer-numbers").style.display = "flex";
        document.getElementById("progress-bar").style.display = "flex";
        document.getElementById("timer-title").textContent = "~ Work Time ~";
        document.getElementById("text").style.display = "none";
        console.log(document.getElementById("break").value * 60);
        console.log(document.getElementById("cycle").value);
        document.getElementById("timer").style.display = "flex"; //showing the timer
        document.getElementById("timer").style.color = "black";
        document.getElementById("timer-title").style.display = "flex";
        document.getElementById("timer-start-button").style.display = "flex";
        document.getElementById("progress-bar").style.display = "flex";
        totalSeconds = document.getElementById("time").value * 60;
        console.log(totalSeconds);
        minutes = Math.floor(totalSeconds / 60);
        ogminutes = Math.floor(totalSeconds / 60);
        seconds = totalSeconds % 60;
        totalSecondsBreak = document.getElementById("break").value * 60;
        minutesBreak = Math.floor(totalSecondsBreak / 60);
        ogminutesBreak = Math.floor(totalSecondsBreak / 60);
        secondsBreak = totalSecondsBreak % 60;
        cycle = document.getElementById("cycle").value;
        ogcycle = document.getElementById("cycle").value;
        console.log(seconds)
        //setting up the inital timer status
    
        if(seconds < 10){ //less than 10 
            console.log("0" + seconds);
            document.getElementById("timer-numbers").textContent = minutes + ":0" + seconds;
        }
        else{
            document.getElementById("timer-numbers").textContent = minutes + ":" + seconds;
        }
    }
    
    //document.getElementById("").style.display = "none";
    //document.getElementById("").style.display = "none";
    // document.getElementById("").style.display = "none";
}

currentTimer = "main";
//timer start 

document.getElementById("timer-start-button").onclick = function(){
    if(document.getElementById("timer-start-button").textContent == "Pause."){
        //stop timer
        document.getElementById("timer-start-button").textContent = "Continue!";  
        if(currentTimer == "main"){
            clearInterval(timerIDMain); 
        } 
        else{
            clearInterval(timerIDBreak); 
        }
        
        
    }
    else if(document.getElementById("timer-start-button").textContent == "View Report."){
        document.getElementById("timer-numbers").style.display = "none";
        document.getElementById("final-report").style.display = "flex";  
        document.getElementById("final-report").style.whiteSpace = "pre";
        document.getElementById("timer-title").textContent = "Final Results";
        if(ogcycle == 1){
            numberOfCycles = (ogminutes * (ogcycle * 2))
        }    
        else{
            numberOfCycles = ((ogminutes * (ogcycle * 2))) - 1;
        }
        document.getElementById("final-report").innerHTML = "Total Work Time (minutes): " + numberOfCycles + "                  " + "Total Break Time (minutes): " + (ogminutesBreak * ogcycle);
        document.getElementById("timer-start-button").textContent = "Restart."
    }
    else if(document.getElementById("timer-start-button").textContent == "Restart."){
        reset();
    }
    else{
        //start timer
        document.getElementById("timer-start-button").textContent = "Pause."
        if(currentTimer == "main"){
            timerIDMain = setInterval(runTimerMain,1000);
        }
        else{
            timerIDBreak = setInterval(runTimerBreak,1000);
        }
        
      
    }
}

function runTimerMain(){ //running timer
    currentTimer = "main";
    if(minutes == 0 && seconds == 0){
        clearInterval(timerIDMain);
        alarmSound();
        document.getElementById("timer-title").textContent = "~ Break Time ~";
        if(cycle > 0){
            totalSecondsBreak = document.getElementById("break").value * 60;
            minutesBreak = Math.floor(totalSecondsBreak / 60);
            secondsBreak = totalSecondsBreak % 60;
            totalElapsedSeconds = 0;
            timerIDBreak = setInterval(runTimerBreak,1000);
            document.getElementById("barbar").style.width = "0%";
            cycle--;
        }
        else{ //done with timer
            document.getElementById("timer-numbers").textContent = "All done!";
            document.getElementById("timer-start-button").textContent = "View Report.";
            document.getElementById("timer-title").display = "none";
            return;
        }
        
    }
    else{
        totalElapsedSeconds++;
        if(seconds == 0){
            minutes--;
            seconds = 59;
        }
        else{
            seconds--;
        }
        if(seconds < 10){ //less than 10 
            console.log("0" + seconds);
            document.getElementById("timer-numbers").textContent = minutes + ":0" + seconds;
        }
        else{
            document.getElementById("timer-numbers").textContent = minutes + ":" + seconds;
        }
        document.getElementById("barbar").style.width = ((( (totalElapsedSeconds) / totalSeconds) * 100)) + "%";
    }
}


function alarmSound(){
    document.getElementById("ringer1").volume = 1.0;
    document.getElementById("ringer1").play();
}

function runTimerBreak(){
    currentTimer = "break";
    if(minutesBreak == 0 && secondsBreak == 0){
        clearInterval(timerIDBreak);
        alarmSound();
        document.getElementById("timer-title").textContent = "~ Work Time ~";
        minutes = Math.floor(totalSeconds / 60);
        seconds = totalSeconds % 60;
        totalSecondsBreak = document.getElementById("break").value * 60;
        totalElapsedSeconds = 0;
        timerIDMain = setInterval(runTimerMain,1000);
        document.getElementById("barbar").style.width = "0%";

    }
    else{
        totalElapsedSeconds++;
         if(secondsBreak == 0){
            minutesBreak--;
            secondsBreak = 59;
        }
        else{
            secondsBreak--;
        }
        if(secondsBreak < 10){ //less than 10 
            console.log("0" + secondsBreak);
            document.getElementById("timer-numbers").textContent = minutesBreak + ":0" + secondsBreak;
        }
        else{
            document.getElementById("timer-numbers").textContent = minutesBreak + ":" + secondsBreak;
        }
        document.getElementById("barbar").style.width = ((( (totalElapsedSeconds) / totalSecondsBreak) * 100)) + "%";

    }
}

function reset(){
    console.log("works")
    //show what was previously hidden
    document.getElementById("text").style.display = "flex";
    document.getElementById("start-button").style.display = "flex";
    document.getElementById("start-button").textContent = "start";
    document.getElementById("title").textContent = "Pomodoro Timer";
    document.getElementById("time").style.display = "flex";
    document.getElementById("break").style.display = "flex";
    document.getElementById("cycle").style.display = "flex";

    //hide what was previously shown
    document.getElementById("timer").style.display = "none"; //showing the timer
    document.getElementById("timer-title").style.display = "none";
    document.getElementById("timer-start-button").style.display = "none";
    document.getElementById("timer-numbers").style.display = "none";
    document.getElementById("progress-bar").style.display = "none";
    document.getElementById("final-report").style.display = "none";

}