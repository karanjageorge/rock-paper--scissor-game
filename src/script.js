
const roundresult = document.getElementById("resultbanner");


const playerScoresDisplay =document.getElementById("playerscore");
const compScoreDisplay =document.getElementById("compscore");
const roundsDisplay = document.getElementById("rounds");
const NewGame = document.getElementById("new-game");
const choiceDisplay = document.getElementById("")


const emojis = { rock: "✊", paper: "✋",scissors: "✌️"};


let playerScore = 0;
let compScore = 0;
let round = 1;
let playersChoice; //Store Player choice 
let compChoice; // store comps choice


//computer random choices

function getCompsChoice(){
    const choices = [`rock`,`paper`,`scissors`];
    const randomChoices = Math.floor(Math.random() * choices.length);
    return choices[randomChoices];


}

//game initalisation
function startGame(playermove){
    playersChoice = playermove;
    compChoice = getCompsChoice();


    //round winner display

     if (playersChoice === compChoice){
        roundresult.textContent = "ITS A TIE";
        roundresult.style.background = "#f01111ff";

    }
    else if(
        (playersChoice === "rock" && compChoice === "scissors") ||
        (playersChoice === "paper" && compChoice === "rock") ||
        (playersChoice === "scissors" && compChoice === "paper") 

    ) {
        playerScore++;
        roundresult.textContent = "PLAYER WINS";
        roundresult.style.background = "#06f806ff";
    }
    else {
        compScore++;
        roundresult.textContent = "COMPUTER WINS";
        roundresult.style.background = "#086794ff";
    
    }

    // display choices
  document.getElementById("playerchoice").textContent = emojis[playersChoice];
  document.getElementById("compchoice").textContent =emojis[compChoice];
    





}


//display emoji
function getEmoji(choices) {
  switch (choices) {
    case "rock": return "✊";
    case "paper": return "✋";
    case "scissors": return "✌️";
  }
}


//limiting the game to 5 rounds
function getRounds(startGame){
    if(round > 5){
        roundresult.textContent = "Game Over! Click 'New Game' to restart.";
    }
}

// scores update
playerScoresDisplay.textContent = playerScore;
compScoreDisplay.textContent = compScore;
roundsDisplay.textContent = round;

//FINAL WINNER
function finalWinner(){
    if(playerScore > compScore){
        roundresult.textContent = "🏆 Player Wins the Game!";
    
    }
    else if(playerScore <compScore){
        roundresult.textContent = "💻 Computer Wins the Game!";
    
    }
    else{
        roundresult.textContent = "🤝 The Game Ends in a Draw!";
    }
}


 


// //game reset
// function newGame(){
//     playerScore = 0;
 
// }