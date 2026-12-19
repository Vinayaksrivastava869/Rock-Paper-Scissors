// Step 1: Initial Scores

let userScore = 0;
let compScore = 0;


// Step 2: Select HTML Elements

const choices = document.querySelectorAll(".choice");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#computer-score");

const msg = document.querySelector("#result-message");


// Step 3: Generate Computer Choice

const genCompChoice = () => {

    const options = ["rock", "paper", "scissors"];

    const randIdx = Math.floor(Math.random() * 3);

    return options[randIdx];

};


// Step 4: Draw Game Function

const drawGame = () => {

    console.log("Game was draw.");

    msg.innerText = "Game was Draw! Play Again.";

    msg.style.backgroundColor = "#64748b";

};


// Step 5: Show Winner Function

const showWinner = (userWin, userChoice, compChoice) => {

    if (userWin) {

        userScore++;

        userScorePara.innerText = userScore;

        console.log("You Win!");

        msg.innerText = `You Win! Your ${userChoice} beats ${compChoice}`;

        msg.style.backgroundColor = "#16a34a";

    } else {

        compScore++;

        compScorePara.innerText = compScore;

        console.log("You Lose!");

        msg.innerText = `You Lose! ${compChoice} beats your ${userChoice}`;

        msg.style.backgroundColor = "#dc2626";

    }

};


// Step 6: Main Game Function

const playGame = (userChoice) => {

    console.log("User Choice =", userChoice);


    // Generate Computer Choice

    const compChoice = genCompChoice();

    console.log("Computer Choice =", compChoice);


    // Check Draw

    if (userChoice === compChoice) {

        drawGame();

    } else {

        let userWin = true;


        // Rock Paper Scissors Logic

        if (userChoice === "rock") {

            userWin = compChoice === "paper" ? false : true;

        }

        else if (userChoice === "paper") {

            userWin = compChoice === "scissors" ? false : true;

        }

        else {

            userWin = compChoice === "rock" ? false : true;

        }


        // Show Winner

        showWinner(userWin, userChoice, compChoice);

    }

};


// Step 7: Add Click Events

choices.forEach((choice) => {

    choice.addEventListener("click", () => {

        const userChoice = choice.getAttribute("id");

        playGame(userChoice);

    });

});