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

console.log(getHumanChoice());

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice){

}