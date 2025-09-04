// Load score from localStorage or initialize if not found
let score = JSON.parse(localStorage.getItem("score")) || {
  wins: 0,
  losses: 0,
  ties: 0
};
updatescore();

// Function to play one round
function playgame(playermove) {
  const computermove = pickcomputermove();
  let result = '';

  if (playermove === "scissor") {
    if (computermove === 'rock') result = 'You Lose';
    else if (computermove === 'paper') result = 'You Win';
    else result = 'Tie';
  }
  else if (playermove === "paper") {
    if (computermove === 'rock') result = 'You Win';
    else if (computermove === 'paper') result = 'Tie';
    else result = 'You Lose';
  }
  else if (playermove === "rock") {
    if (computermove === 'rock') result = 'Tie';
    else if (computermove === 'paper') result = 'You Lose';
    else result = 'You Win';
  }

  // Update score
  if (result === "You Win") score.wins++;
  else if (result === "You Lose") score.losses++;
  else score.ties++;

  // Save to localStorage
  localStorage.setItem("score", JSON.stringify(score));
  updatescore();

  // Show result
  const resultElement = document.querySelector('.js-result');
  resultElement.textContent = result;
  resultElement.className = 'js-result result'; // reset classes

  if (result === "You Win") resultElement.classList.add("win");
  else if (result === "You Lose") resultElement.classList.add("lose");
  else resultElement.classList.add("tie");

  // Show moves
  document.querySelector('.js-moves').innerHTML = `
    You
    <img src="images/${playermove}.png" class="move" alt="${playermove}">
    <img src="images/${computermove}.png" class="move" alt="${computermove}">
    Computer
  `;
}

// Function to update score display
function updatescore() {
  document.querySelector('.js-score').innerHTML =
    `Wins: ${score.wins} | Losses: ${score.losses} | Ties: ${score.ties}`;
}

// Function to reset score
function resetScore() {
  score = { wins: 0, losses: 0, ties: 0 };
  localStorage.removeItem("score");
  updatescore();
  document.querySelector(".js-result").textContent = "";
  document.querySelector(".js-moves").textContent = "";
}

// Function to pick computer move
function pickcomputermove() {
  const randomnum = Math.random();
  if (randomnum < 1 / 3) return 'rock';
  else if (randomnum < 2 / 3) return 'paper';
  else return 'scissor';
}
function goHome() {
  window.location.href = "homepage.html";
}
