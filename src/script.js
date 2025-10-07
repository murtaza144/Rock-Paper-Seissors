let userScore = 0;
let compScore = 0;
const choices = document.querySelectorAll(".choice");
const msg = document.querySelector(".msg");
const userScorep = document.querySelector("#user-score");
const compScorep = document.querySelector("#Comp-score");
// console.log(msg.innerText);
const draw = () => {
  console.log("The Game is Draw");
  msg.innerText = `Game Draw Play Again!`;
  msg.style.backgroundColor = "black";
};

const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    userScore++;
    userScorep.innerText = userScore;
    console.log("You Win !");
    msg.innerText = `You Win! your ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor = "green";
  } else {
    compScore++;
    compScorep.innerText = compScore;
    console.log("You Lose !");
    msg.innerText = `You Lose!  ${compChoice} beats your ${userChoice}`;
    msg.style.backgroundColor = "red";
  }
};

const genCompChoice = () => {
  const options = ["rock", "paper", "seissor"];
  const Rndidx = Math.floor(Math.random() * 3);
  return options[Rndidx];
  //   console.log();

  //rock , paper, seissor
};

const playGame = (userChoice) => {
  console.log("User Choice = ", userChoice);
  const compChoice = genCompChoice();
  console.log("Computer Choice =", compChoice);

  if (userChoice === compChoice) {
    draw();
  } else {
    let userWin = true;
    if (userChoice === "rock") {
      //seissor , paper
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      // sessior , rock
      userWin = compChoice === "sessior" ? false : true;
    } else {
      userWin = compChoice === "rock" ? false : true;
    }
    showWinner(userWin, userChoice, compChoice);
  }
};

choices.forEach((choice) => {
  //   console.log(choice);
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    // console.log("The Choice is Clicked", userChoice);
    playGame(userChoice);
  });
});

// console.log(choices.innerHTML);
// console.log(choices.getAttribute);
