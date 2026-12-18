let homeScore = 0;

let  awayScore = 0;

let homePoints = document.getElementById("home-score");

let awayPoints = document.getElementById("away-score");


function homeOne() {
  homeScore = homeScore + 1
  homePoints.textContent = homeScore
}

function homeTwo() {
  homeScore = homeScore + 2
  homePoints.textContent = homeScore
}

function homeThree() {
  homeScore = homeScore + 3
  homePoints.textContent = homeScore
}

function awayOne() {
  awayScore = awayScore + 1
  awayPoints.textContent = awayScore
}

function awayTwo() {
  awayScore = awayScore + 2
  awayPoints.textContent = awayScore
}

function awayThree() {
  awayScore = awayScore + 3
  awayPoints.textContent = awayScore
}

function reset() {
  homeScore = 0;
  awayScore = 0;
  homePoints.textContent = 0;
  awayPoints.textContent = 0;
}