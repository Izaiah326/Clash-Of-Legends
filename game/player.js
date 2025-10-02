class Player {
  constructor(name, deck) {
    this.name = name;
    this.deck = deck;
    this.hand = [];
    this.health = 20;       // Optional: not currently used
    this.energy = 0;        // Not needed in simple mode but can stay
    this.maxEnergy = 0;
  }

  startTurn() {
    this.maxEnergy += 1;
    this.energy = this.maxEnergy;

    const drawnCard = this.deck.draw();
    if (drawnCard) {
      this.hand.push(drawnCard);
      console.log(`${this.name} drew: ${drawnCard.name}`);
    }
  }

  drawToHand(count = 1) {
  for (let i = 0; i < count; i++) {
    const card = this.deck.draw();
    if (card) this.hand.push(card);
  }
}


  playCard(index) {
    const card = this.hand[index];
    if (!card) {
      console.log(`${this.name} has no card at index ${index}.`);
      return null;
    }

    this.hand.splice(index, 1);     // Remove card from hand
    this.deck.discard(card);        // Add to discard pile
    return card;                    // Return card so it can be compared
  }

  showHand() {
    if (this.hand.length === 0) {
      console.log(`${this.name}'s hand is empty.`);
      return;
    }
  
    console.log(`\n${this.name}'s hand:`);
    this.hand.forEach((card, i) => {
      console.log(`  [${i}] ${card.name} [${card.cardClass}] (${card.rarity})`);
      console.log(`       STR: ${card.stats.Strength}, DEX: ${card.stats.Dexterity}, CON: ${card.stats.Constitution}`);
      console.log(`       INT: ${card.stats.Intelligence}, CHA: ${card.stats.Charisma}`);
      console.log('');
    });
  }
  

  isDefeated() {
    return this.health <= 0;
  }
}

module.exports = Player;
