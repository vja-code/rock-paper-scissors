console.log("Hello World!");

function getComputerChoice(){
    return Math.floor(Math.random() * 3);
}

console.log(getComputerChoice())



function getHumanChoice(){
    let h_choice = prompt("Enter 1(Rock), 2(Paper), or 3(Scissors)");

    return h_choice;
}    

console.log(getHumanChoice());