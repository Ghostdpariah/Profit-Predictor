"use strict";
let profitGoal = Number(document.getElementById("goalInput").value);
const resetBtn = document.getElementById("resetBtn");
const playerCard = document.getElementById("playerCard");
const compCard = document.getElementById("compCard");
const resetGameBtn = document.getElementById("resetBtn");
const progessBar = document.getElementById("playerProgress");
const playerProfit = document.getElementById("playerProfit");
const playerSellBtn = document.getElementById("playerSell");
const playerInvestBtn = document.getElementById("playerInvest");
const playerInvestActive = document.getElementById("playerInvestState");
const statusUpdate = document.getElementById("status");
const compProfit = document.getElementById("compProfit");
const compSellBtn = document.getElementById("compSell");
const compInvestBtn = document.getElementById("compInvest");
const compInvestActive = document.getElementById("compInvestState");
const feed = document.getElementById("feed");
const cardTittle = document.querySelector(".card-title");
const investmentAmount = 10000;
let currentProfitPlayer = 0;
let currentProfitComp = 0;
let investmentMadePlayer = false;
let investmentMadeComp = false;

playerInvestBtn.addEventListener("click", () => {
  if (currentProfitPlayer > investmentAmount) {
    currentProfitPlayer = currentProfitPlayer - investmentAmount;
    investmentMadePlayer = true;
    playerProfit.textContent = currentProfitPlayer;
    playerInvestActive.textContent = "Yes";
  } else {
    feed.textContent = `You do not have ₦${investmentAmount} to invest.`;
  }
});

playerSellBtn.addEventListener("click", () => {
  let randomSalePlayer = Math.trunc(Math.random() * 20000) + 5000;
  if (investmentMadePlayer) {
    currentProfitPlayer = currentProfitPlayer + randomSalePlayer * 2;
  } else {
    currentProfitPlayer = currentProfitPlayer + randomSalePlayer;
  }

  playerProfit.textContent = currentProfitPlayer;
  currentProfitPlayer > currentProfitComp &&
    (statusUpdate.textContent = "You're ahead");
  feed.textContent = `Player sold and earned ${randomSalePlayer}. Total: ${currentProfitPlayer}`;

  if (currentProfitPlayer >= profitGoal) {
    playerCard.classList.add("winner-glow");
    playerSellBtn.style.display = "none";
    compSellBtn.style.display = "none";
    playerInvestBtn.style.display = "none";
    compInvestBtn.style.display = "none";
    statusUpdate.textContent = "Player Wins";
    feed.textContent = "Player Wins";
  }
  playerInvestActive.textContent = "No";
});

compInvestBtn.addEventListener("click", () => {
  if (currentProfitComp > investmentAmount) {
    currentProfitComp = currentProfitComp - investmentAmount;
    investmentMadeComp = true;
    compProfit.textContent = currentProfitComp;
    compInvestActive.textContent = "Yes";
  } else {
    feed.textContent = `You do not have ₦${investmentAmount} to invest.`;
  }
});

compSellBtn.addEventListener("click", () => {
  const randomSaleComp = Math.trunc(Math.random() * 20000) + 5000;
  if (investmentMadeComp) {
    currentProfitComp = currentProfitComp + randomSaleComp * 2;
  } else {
    currentProfitComp = currentProfitComp + randomSaleComp;
  }

  compProfit.textContent = currentProfitComp;
  currentProfitComp > currentProfitPlayer &&
    (statusUpdate.textContent = "Competitor is leading");
  compInvestActive.textContent = "No";
  feed.textContent = `Competitor sold and earned ${randomSaleComp}. Total: ${currentProfitComp}`;

  if (currentProfitComp >= profitGoal) {
    compCard.classList.add("winner-glow");
    compSellBtn.style.display = "none";
    playerSellBtn.style.display = "none";
    playerInvestBtn.style.display = "none";
    compInvestBtn.style.display = "none";
    statusUpdate.textContent = "Competitor wins";
    feed.textContent = "Competitor Wins";
  }
});

resetBtn.addEventListener("click", () => {
  currentProfitPlayer = 0;
  currentProfitComp = 0;
  playerProfit.textContent = currentProfitPlayer;
  compProfit.textContent = currentProfitComp;
  compSellBtn.style.display = "block";
  playerSellBtn.style.display = "block";
  playerInvestBtn.style.display = "block";
  compInvestBtn.style.display = "block";
  playerCard.classList.remove("winner-glow");
  compCard.classList.remove("winner-glow");
});
