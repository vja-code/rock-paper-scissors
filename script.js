console.log("Hello World!");

function getComputerChoice(){
    let c_choice = Math.floor(Math.random() * 3);

    switch(c_choice) {
        case 0:
            c_choice = "rock"
            break;
        case 1:
            c_choice = "paper"
            break;
        case 2:
            c_choice = "scissors"
            break;
    }
    console.log(c_choice);
    return c_choice;
}

function getHumanChoice(){
    let h_choice = prompt("Enter Rock, Paper, or Scissors").toLowerCase();
    console.log(h_choice);
    return h_choice;
}    

function playGame(){

    let humanScore = 0;
    let computerScore = 0;

    const translator = {
        "rock": 0,
        "paper": 1,
        "scissors": 2
    };

    function playRound(computerChoice,humanChoice){ 
        let c_Int = translator[computerChoice]
        let h_Int = translator[humanChoice]

        const result = (((h_Int - c_Int) + 3) % 3);

        switch (result){
            case 0: 
                return `It'a tie! You both chose ${humanChoice}`;
            case 1:
                humanScore++
                return `You win! ${humanChoice} beats ${computerChoice}`;
            case 2: 
                computerScore++;
                return `You lose! ${computerChoice} beats ${humanChoice}`;
        }
    };

    for (let i = 0; i < 5; i++){
        console.log(playRound(getComputerChoice(),getHumanChoice()));
        console.log("Current Score is: human - " + humanScore + ", computer - " + computerScore)
    }

    if (humanScore > computerScore){
        console.log("You win with a score of "+ humanScore + " to " + computerScore);
    } else if (computerScore > humanScore) {
        console.log("You lose with a score of " + computerScore + " to " + humanScore);
    } else {
        console.log("It's a tie with a score of " + humanScore + " each.")
    }
}

playGame();

