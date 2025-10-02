class Deck {
  constructor(cards = []) {
    this.originalCards = [...cards]; // For resets
    this.cards = [...cards];
    this.discardPile = [];           // New discard pile
    this.shuffle();
  }

  shuffle() {
    for (let i = this.cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
    }
  }

  draw() {
    if (this.cards.length === 0) {
      console.log("Deck empty. Reshuffling discard pile...");
      this.reshuffleDiscard();
    }

    const card = this.cards.shift();
    return card || null;
  }

  discard(card) {
    if (card) {
      this.discardPile.push(card);
    }
  }

  reshuffleDiscard() {
    if (this.discardPile.length === 0) {
      console.log("No cards left to reshuffle!");
      return;
    }

    this.cards = [...this.discardPile];
    this.discardPile = [];
    this.shuffle();
  }

  reset() {
    this.cards = [...this.originalCards];
    this.discardPile = [];
    this.shuffle();
  }

  get size() {
    return this.cards.length;
  }

  get discardSize() {
    return this.discardPile.length;
  }
}

module.exports = Deck;
