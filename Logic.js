let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    let rnd = Math.random();
    if (rnd <= 0.333333) {
        return "Rock";
    }
    else if (rnd >= 0.666666) {
        return "Paper";
    }
    else {
        return "Scissors";
    }

}

//written input method to get human Score

/*function getHumanChoice() {
    let nonValidResponse = true;
    while (nonValidResponse) {
        nonValidResponse = false;
        let choice = prompt("Enter one of the following: R for rock, P for paper and S for scissors").toLocaleLowerCase();
        if (choice === "r") {
            return "Rock"
        }
        else if (choice === "p") {
            return "Paper"
        }
        else if (choice === "s") {
            return "Scissors"
        }
        else {
            alert("Silly goose you can only enter R (for rock), P (for paper) and S (for scissors)")
            nonValidResponse = true;
        }
    }
}*/

//Some code that I forgot about and DEFENITLY DOESN'T MATTER (I think it chooses whether the pcu or player wins?)

const gameResults = document.querySelector("#game-results");
const scoreBoard = document.createElement("div");
scoreBoard.textContent = "Score: 0-0"
gameResults.appendChild(scoreBoard);

function playRound(humanChoice, computerChoice) {
    const result = document.createElement("div");
    if (humanChoice === computerChoice) {
        result.textContent = "tie";
    }
    //Human winning conditions
    else if ((humanChoice === "Rock") && (computerChoice === "Scissors")) {
        result.textContent = "YOU WIN!!! " + humanChoice + " beats " + computerChoice;
        humanScore++;
    }
    else if ((humanChoice === "Paper") && (computerChoice === "Rock")) {
        result.textContent = "YOU WIN!!! " + humanChoice + " beats " + computerChoice;
        humanScore++;
    }
    else if ((humanChoice === "Scissors") && (computerChoice === "Paper")) {
        result.textContent = "YOU WIN!!! " + humanChoice + " beats " + computerChoice;
        humanScore++;
    }
    //Computer winning conditions
    else if ((humanChoice === "Scissors") && (computerChoice === "Rock")) {
        result.textContent = "YOU LOSE >:( !!! " + computerChoice + " beats " + humanChoice;
        computerScore++;
    }
    else if ((humanChoice === "Rock") && (computerChoice === "Paper")) {
        result.textContent = "YOU LOSE >:( !!! " + computerChoice + " beats " + humanChoice;
        computerScore++;
    }
    else if ((humanChoice === "Paper") && (computerChoice === "Scissors")) {
        result.textContent = "YOU LOSE >:( !!! " + computerChoice + " beats " + humanChoice;
        computerScore++;
    }
    scoreBoard.textContent = "Score: " + humanScore + "-" + computerScore;
    gameResults.appendChild(result);

}
//setting values

let buttonsContainer = document.querySelector("#buttons-container")
let buttons = buttonsContainer.querySelectorAll(".choice-button");
let resetButton = document.querySelector("#reset-button")
let gameEnd = false;

//Code for game reset

resetButton.addEventListener("click", function () {
    gameEnd = false;
    computerScore = 0;
    humanScore = 0;
    scoreBoard.textContent = "Score: " + humanScore + "-" + computerScore;
    gameResults.innerHTML = "";
    gameResults.appendChild(scoreBoard);
})

//Code for the game calculation/result

buttons.forEach(btn => {
    btn.addEventListener("click", function () {


        if (!gameEnd) {
            playRound(btn.id, getComputerChoice());
        }
        if (humanScore === 5 || computerScore === 5) {
            if (!gameEnd) {
                if (humanScore === 5) alert("YOU WON!!!! :)))))");
                else if (computerScore === 5) alert("YOU LOOOOOOOOSE!!!!!! >>>>:)")
            }
            gameEnd = true;

        }
    })
    console.log(btn.id);
})

//Logic that plays 5 rounds
/*
function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    function playRound(humanChoice, computerChoice) {
        if (humanChoice === computerChoice) {
            alert("Tie");
        }
        //Human winning conditions
        else if ((humanChoice === "Rock") && (computerChoice === "Scissors")) {
            alert("YOU WIN!!! " + humanChoice + " beats " + computerChoice);
            humanScore++;
        }
        else if ((humanChoice === "Paper") && (computerChoice === "Rock")) {
            alert("YOU WIN!!! " + humanChoice + " beats " + computerChoice);
            humanScore++;
        }
        else if ((humanChoice === "Scissors") && (computerChoice === "Paper")) {
            alert("YOU WIN!!! " + humanChoice + " beats " + computerChoice)
            humanScore++;
        }
        //Computer winning conditions
        else if ((humanChoice === "Scissors") && (computerChoice === "Rock")) {
            alert("YOU LOSE >:( !!! " + computerChoice + " beats " + humanChoice);
            computerScore++;
        }
        else if ((humanChoice === "Rock") && (computerChoice === "Paper")) {
            alert("YOU LOSE >:( !!! " + computerChoice + " beats " + humanChoice);
            computerScore++;
        }
        else if ((humanChoice === "Paper") && (computerChoice === "Scissors")) {
            alert("YOU LOSE >:( !!! " + computerChoice + " beats " + humanChoice);
            computerScore++;
        }

    }
    for (i = 0; i <= 5; i++) {
        playRound(getHumanChoice(), getComputerChoice());
        alert("Player score: " + humanScore);
        alert("Computer score: " + computerScore);
    }

    if (humanScore > computerScore) { console.log("END OF THE GAME YOU WIIIIIIIIIIN"); }
    else if (humanScore < computerScore) { console.log("END OF THE GAME YOU LOOOOOOOOOOOOSE"); }
    else { console.log("END OF THE GAME TIIIIIIIIIIIE"); }
}

playGame();*/


