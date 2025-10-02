// /game/gameStatBattle.js

const sampleCards = require('./sampleCards');
const Deck = require('./deck');
const Player = require('./player');

// List of all available stats
const STATS = ["Strength", "Dexterity", "Constitution", "Intelligence", "Charisma"];

// Create players and decks
const player1 = new Player("Isaiah", new Deck(sampleCards));
const player2 = new Player("Bot", new Deck(sampleCards));

let player1Score = 0;
let player2Score = 0;
const TOTAL_ROUNDS = 5;

console.log("🔥 Clash of Legends — Stat Battle Mode 🔥");

for (let round = 1; round <= TOTAL_ROUNDS; round++) {
  console.log(`\n🔁 ROUND ${round}`);

  // Pick random stat
  const stat = STATS[Math.floor(Math.random() * STATS.length)];
  console.log(`📊 Stat for this round: ${stat.toUpperCase()}`);

  // Each player draws and plays their top card
  const card1 = player1.deck.draw();
  const card2 = player2.deck.draw();

  if (!card1 || !card2) {
    console.log("One or both players are out of cards!");
    break;
  }

  console.log(`\n${player1.name} plays:\n${card1.describe()}`);
  console.log(`\n${player2.name} plays:\n${card2.describe()}`);

  const stat1 = card1.getStat(stat);
  const stat2 = card2.getStat(stat);

  console.log(`\n🆚 Comparing ${stat}:`);
  console.log(`${player1.name}: ${stat1}`);
  console.log(`${player2.name}: ${stat2}`);

  if (stat1 > stat2) {
    console.log(`🏆 ${player1.name} wins the round!`);
    player1Score++;
  } else if (stat2 > stat1) {
    console.log(`🤖 ${player2.name} wins the round!`);
    player2Score++;
  } else {
    console.log("⚖️ It's a tie!");
  }

  // Discard played cards
  player1.deck.discard(card1);
  player2.deck.discard(card2);

  console.log(`\n📈 Score — ${player1.name}: ${player1Score} | ${player2.name}: ${player2Score}`);
}

console.log("\n🎮 GAME OVER");
if (player1Score > player2Score) {
  console.log(`🏆 ${player1.name} is the Champion!`);
} else if (player2Score > player1Score) {
  console.log(`🤖 ${player2.name} wins the match!`);
} else {
  console.log("⚖️ It's a draw!");
}
