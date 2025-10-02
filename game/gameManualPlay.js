// /game/gameManualPlay.js

const readline = require('readline');
const sampleCards = require('./sampleCards');
const Deck = require('./deck');
const Player = require('./player');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const STATS = ["Strength", "Dexterity", "Constitution", "Intelligence", "Charisma"];
const player1 = new Player("Isaiah", new Deck(sampleCards));
const bot = new Player("Bot", new Deck(sampleCards));

const TOTAL_ROUNDS = 5;
let round = 1;
let player1Score = 0;
let botScore = 0;

player1.drawToHand(5);
bot.drawToHand(5);

function promptPlayer(stat) {
  // ✅ NEW HAND CHECK (stops game if no cards left)
  if (player1.hand.length === 0) {
    console.log(`\n🛑 ${player1.name} has no cards left to play!`);
    console.log("🎮 GAME OVER");
    console.log(`Final Score — ${player1.name}: ${player1Score} | Bot: ${botScore}`);
    console.log(player1Score > botScore ? "🏆 Isaiah is the Champion!" :
            player1Score < botScore ? "🤖 Bot wins!" : "⚖️ It's a draw!");
    rl.close();
    return; // stop here so it doesn't ask for input
  }

  console.log(`\n📊 Stat for this round: ${stat.toUpperCase()}`);
  player1.showHand();

  rl.question(`Choose a card index to play (0–${player1.hand.length - 1}): `, (index) => {
    const chosenIndex = parseInt(index);

    if (isNaN(chosenIndex) || chosenIndex < 0 || chosenIndex >= player1.hand.length) {
      console.log("❌ Invalid selection. Try again.");
      return promptPlayer(stat);
    }

    const playerCard = player1.hand.splice(chosenIndex, 1)[0];
    const botCardIndex = Math.floor(Math.random() * bot.hand.length);
    const botCard = bot.hand.splice(botCardIndex, 1)[0];

    const playerStat = playerCard.getStat(stat);
    const botStat = botCard.getStat(stat);

    console.log(`\n🧍 Isaiah plays:\n${playerCard.describe()}`);
    console.log(`\n🤖 Bot plays:\n${botCard.describe()}`);

    console.log(`\n🆚 Comparing ${stat}:`);
    console.log(`Isaiah: ${playerStat}`);
    console.log(`Bot: ${botStat}`);

    if (playerStat > botStat) {
      console.log("🏆 Isaiah wins the round!");
      player1Score++;
    } else if (botStat > playerStat) {
      console.log("🤖 Bot wins the round!");
      botScore++;
    } else {
      console.log("⚖️ It's a tie!");
    }

    round++;
    if (round > TOTAL_ROUNDS) {
      console.log("\n🎮 GAME OVER");
      console.log(`Final Score — Isaiah: ${player1Score} | Bot: ${botScore}`);
      console.log(player1Score > botScore ? "🏆 Isaiah is the Champion!" :
              player1Score < botScore ? "🤖 Bot wins!" : "⚖️ It's a draw!");
      rl.close();
    } else {
      player1.drawToHand(1);
      bot.drawToHand(1);
      const nextStat = STATS[Math.floor(Math.random() * STATS.length)];
      promptPlayer(nextStat);
    }
  });
}

// Start first round
const firstStat = STATS[Math.floor(Math.random() * STATS.length)];
promptPlayer(firstStat);
