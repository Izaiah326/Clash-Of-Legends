// /game/game.js
const sampleCards = require('./sampleCards');
const Deck = require('./deck');
const Player = require('./player');

const player1 = new Player("Isaiah", new Deck(sampleCards));
const player2 = new Player("Bot", new Deck(sampleCards));

// Play up to 5 rounds
const MAX_ROUNDS = 5;
let round = 1;
let player1Score = 0;
let player2Score = 0;

while (round <= MAX_ROUNDS) {
  console.log(`\n⚔️ ROUND ${round}`);
  player1.startTurn();
  player2.startTurn();

  // Auto play the first card in hand if available
  const card1 = player1.hand[0];
  const card2 = player2.hand[0];

  if (!card1 || !card2) {
    console.log("One or both players have no cards left!");
    break;
  }

  console.log(`Isaiah plays: ${card1.name} [Power: ${card1.power}]`);
  console.log(`Bot plays: ${card2.name} [Power: ${card2.power}]`);

  if (card1.power > card2.power) {
    console.log("🏆 Isaiah wins the round!");
    player1Score++;
  } else if (card2.power > card1.power) {
    console.log("🤖 Bot wins the round!");
    player2Score++;
  } else {
    console.log("⚖️ It's a tie!");
  }

  // Discard the cards played
  player1.playCard(0);
  player2.playCard(0);

  console.log(`Score — Isaiah: ${player1Score} | Bot: ${player2Score}`);
  round++;
}

console.log("\n🎉 GAME OVER");
if (player1Score > player2Score) {
  console.log("🏆 Isaiah is the winner!");
} else if (player2Score > player1Score) {
  console.log("🤖 Bot wins!");
} else {
  console.log("⚖️ The game ends in a tie.");
}
