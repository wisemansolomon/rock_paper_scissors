//when we write functions that return and are to be used for further processing, 
// it is best to collect the return in a variable. Easier to understand and easy to
//pass around. 
//Also note that when we assign a function call to a variable, the return value is what's assigned and 
//not the function. So accessing the variable afterwards only provide the assigned value, it doesn't recall
//the function. So we need to recall the function again in another line to get a different return value.



function playGame() {
    //two parties are playing this game and there is going to be a score so we need players score variables
    let humanScore = 0;
    let computerScore = 0;
    let playAttempt = 0;

    while (playAttempt < 5) {
        //implement before we count therefore 1 is after logic has run meaning logic ran for 0.
        let computerChoice = getComputerChoice();
        let humanChoice = getHumanChoice();
        playRound(computerChoice, humanChoice);
        playAttempt++;
    }
    //after all attempts the loop exits and then we display below to user
    console.log("maximum play rounds exceeded, Game over");

    function playRound(computerChoice, humanChoice) {
        if (computerChoice === humanChoice) {
            console.log("Tie");
        } else if (computerChoice === "rock") {
            if (humanChoice === "paper") {
                console.log('You Win!');
                humanScore++;
                console.log("human score: " + humanScore);
            } else if (humanChoice === "scissors") {
                console.log('Computer Wins!');
                computerScore++;
                console.log("Computer score: " + computerScore);
            }
        } else if (computerChoice === "paper") {
            if (humanChoice === "rock") {
                console.log('You Win!');
                humanScore++;
                console.log("human score: " + humanScore);
            } else if (humanChoice === "scissors") {
                console.log('Computer Wins!');
                computerScore++;
                console.log("Computer score: " + computerScore);
            }
        } else if (computerChoice === 'scissors') {
            if (humanChoice === "rock") {
                console.log('You Win!');
                humanScore++;
                console.log("human score: " + humanScore);
            } else if (humanChoice === "paper") {
                console.log('Computer Wins!');
                computerScore++;
                console.log("Computer score: " + computerScore);
            }
        }   
        
    }    
}

playGame()
//Notice the use of if statement  only for the getComputerChoice and not else if nor else cos once an if statement 
//returns, it exits the function and never checks the other options and we do not want to checks even


function getComputerChoice() {
    let randomNumber = Math.floor(Math.random()*3 + 1);
    if (randomNumber === 1) {
        return "rock";
    }
    if (randomNumber === 2) {
        return "paper";
    }
    if (randomNumber === 3) {
        return "scissors";
    }
}

function getHumanChoice() {
    let input =  prompt("Enter your choice").toLowerCase();
    if ((input !== "rock") && (input !== "paper") && (input !== "scissors")) {
        console.log("invalid input");
        return;
    } else {
        return input;
    }
    
}






//We play one round. It is easy to implement and builds on doing the easier things first

