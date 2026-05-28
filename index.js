let scoreHome = document.getElementById("score-home");
let scoreGuest = document.getElementById("score-guest");

let sumHome = 0; 
let sumGuest = 0; 

function add1home(){
    sumHome = sumHome +1;
    scoreHome.textContent = sumHome;
}
function add1guest(){
    sumGuest = sumGuest +1;
    scoreGuest.textContent = sumGuest;
}
function add2home(){
    sumHome = sumHome +2;
    scoreHome.textContent = sumHome;
}
function add2guest(){
    sumGuest = sumGuest +2;
    scoreGuest.textContent = sumGuest;
}

function add3home(){
    sumHome = sumHome +3;
    scoreHome.textContent = sumHome;
}
function add3guest(){
    sumGuest = sumGuest +3;
    scoreGuest.textContent = sumGuest;
}

