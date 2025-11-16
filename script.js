function getComputerChoice() {
    let num = Math.floor(Math.random() * 10);

    if (num > 6) return "rock";
    if (num > 3) return "paper";
    return "scissors";
}


function getWinner(player, computer) {
	if (player === computer) return "Draw";
    if (
        (player === "rock" && computer === "scissors") ||
        (player === "paper" && computer === "rock") ||
        (player === "scissors" && computer === "paper")
    ) {
        return "You Win!";
    }
    return "You Lose!";
}


document.getElementById("rock").onclick = function() {
    play("rock");
};
document.getElementById("paper").onclick = function() {
    play("paper");
};
document.getElementById("scissors").onclick = function() {
    play("scissors");
};

function play(playerChoice) {
    let computerChoice = getComputerChoice();
    let result = getWinner(playerChoice, computerChoice);

    document.getElementById("demo").innerHTML =
        "You chose: " + playerChoice +
        "<br>Computer chose: " + computerChoice +
        "<br><strong>" + result + "</strong>";
}
