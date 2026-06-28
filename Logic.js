//let humanScore = 0;
//let computerScore = 0;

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

function getHumanChoice() {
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
}
/*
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
*/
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

playGame();