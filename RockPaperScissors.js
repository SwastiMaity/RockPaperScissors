let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");
const resetBtn = document.querySelector("#reset");
const userChoiceImg = document.querySelector("#user-choice-img");
const compChoiceImg = document.querySelector("#comp-choice-img");

const genCompChoice = () => {
  const options = ["rock", "paper", "scissors"];
  const randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
};

const drawGame = () => {
  msg.innerText = "It's a draw — try again.";
  msg.style.backgroundColor = "#081b31";
  flashSelection();
};

const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    userScore++;
    userScorePara.innerText = userScore;
    msg.innerText = `You win! Your ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor = "#1ca25f";
    flashSelection(true);
  } else {
    compScore++;
    compScorePara.innerText = compScore;
    msg.innerText = `You lost. ${compChoice} beats your ${userChoice}`;
    msg.style.backgroundColor = "#d64545";
    flashSelection(false);
  }
};

// update the small result images below the scoreboard
const updateChoiceImages = (userChoice, compChoice) => {
  // Set the src attribute (avoid empty string) so CSS can hide/show reliably
  userChoiceImg.setAttribute("src", `./images/${userChoice}.png`);
  userChoiceImg.setAttribute("alt", userChoice);
  userChoiceImg.style.display = "";

  compChoiceImg.setAttribute("src", `./images/${compChoice}.png`);
  compChoiceImg.setAttribute("alt", compChoice);
  compChoiceImg.style.display = "";
};

// add/remove highlight classes on the choice buttons
const highlightChoices = (userChoice, compChoice) => {
  choices.forEach((c) => c.classList.remove("selected", "comp-selected"));
  const userEl = document.getElementById(userChoice);
  const compEl = document.getElementById(compChoice);
  if (userEl) userEl.classList.add("selected");
  if (compEl) compEl.classList.add("comp-selected");
};

const clearHighlights = () => {
  choices.forEach((c) => c.classList.remove("selected", "comp-selected"));
};

// small helper to briefly animate the selection area
const flashSelection = (userWon) => {
  // this can be extended for special effects
  // keep it simple: briefly pulse the msg
  msg.style.transform = "scale(1.02)";
  setTimeout(() => (msg.style.transform = ""), 280);
};

const playGame = (userChoice) => {
  //Generate computer choice
  const compChoice = genCompChoice();

  // show chosen icons and highlight selections
  updateChoiceImages(userChoice, compChoice);
  highlightChoices(userChoice, compChoice);

  if (userChoice === compChoice) {
    //Draw Game
    drawGame();
  } else {
    let userWin = true;
    if (userChoice === "rock") {
      //scissors, paper
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      //rock, scissors
      userWin = compChoice === "scissors" ? false : true;
    } else {
      //rock, paper
      userWin = compChoice === "rock" ? false : true;
    }
    showWinner(userWin, userChoice, compChoice);
  }

  // remove highlight after a short delay so user can see selection
  setTimeout(() => clearHighlights(), 900);
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
}); 

// Reset handler
if (resetBtn) {
  resetBtn.addEventListener("click", () => {
    userScore = 0;
    compScore = 0;
    userScorePara.innerText = userScore;
    compScorePara.innerText = compScore;
    msg.innerText = "Play your move";
    msg.style.backgroundColor = "var(--accent)" || "#081b31";
    // Remove src attribute so browser won't render a missing/placeholder image
    userChoiceImg.removeAttribute("src");
    userChoiceImg.removeAttribute("alt");
    userChoiceImg.style.display = "none";

    compChoiceImg.removeAttribute("src");
    compChoiceImg.removeAttribute("alt");
    compChoiceImg.style.display = "none";
    clearHighlights();
  });
}