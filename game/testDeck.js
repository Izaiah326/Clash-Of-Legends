const sampleCards = require('./sampleCards');
const Deck = require('./deck');

const playerDeck = new Deck(sampleCards);

console.log(`Deck size: ${playerDeck.size}`);
console.log("Drawing cards and showing stats:");

while (playerDeck.size > 0) {
  const card = playerDeck.draw();
  console.log(card.describe());
  console.log('---------------------------');
  playerDeck.discard(card);
}

console.log(`Deck now has ${playerDeck.size} cards`);
console.log(`Discard pile has ${playerDeck.discardSize} cards`);

console.log("Drawing from empty deck to trigger reshuffle...");
const reshuffledCard = playerDeck.draw();
console.log("→ Drew after reshuffle:");
console.log(reshuffledCard.describe());

