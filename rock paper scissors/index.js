const playertext =document.querySelector("#Playertext");
const computertext =document.querySelector("#Computertext");
const resulttext =document.querySelector("#resulttext");
const choicebtn =document.querySelectorAll("#choicebtn");

let player;
let computer;
let result;

choicebtn.forEach(button => button.addEventListener("click", () => {

    player=button.textContent;
    computerturn();
    playertext.textContent=`Player: ${player}`;
    computertext.textContent=`Computer: ${computer}`;
    resulttext.textContent = winner();
}));


function computerturn (){
    const RandonNo =Math.floor(Math.random() * 3) + 1;

    switch(RandonNo){
        case 1:
            computer="ROCK";
            break;
        case 2:
            computer="PAPER";
            break;
        case 3:
            computer="SCISSORS";
            break;
    }

}

function winner(){
    if(player == computer) return "DRAW!";
    else if(computer == "ROCK"){
        return (player=="PAPER") ? "YOU WIN!" : "YOU LOSE!";
    }
    else if(computer == "PAPER"){
        return (player == "SCISSORS") ? "YOU WIN!" : "YOU LOSE!";
    }
    else if(computer == "SCISSORS"){
        return (player == "ROCK") ? "YOU WIN!" : "YOU LOSE!";
    }
}