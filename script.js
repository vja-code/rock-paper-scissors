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

    return c_choice;
}

console.log(getComputerChoice())



function getHumanChoice(){
    let h_choice = prompt("Enter Rock, Paper, or Scissors").toLowerCase();
    
    return h_choice;
}    

let humanScore = 0;
let computerScore = 0;

const translator = {
    "rock": 1,
    "paper": 2,
    "scissors": 3
};

function playRound(humanChoice,computerChoice){ 
    let c_Int = translator[computerChoice]
    let h_Int = translator[humanChoice]

    const result = (((c_Int - h_Int) + 3) % 3);

    switch (result){
        case 0: 
            return `It'a tie! You both chose ${humanChoice}`;
            break;
        case 1: 
            return `You win! ${humanChoice} beats ${computerChoice}`;
            humanScore++;
            break;
        case 2:
            return `Yo lose! ${humanChoice} loses to ${computerChoice}`
            computerScore++
            break;
    }
};

console.log(playRound(getHumanChoice(),getComputerChoice()));


