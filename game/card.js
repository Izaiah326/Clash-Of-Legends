// /game/Card.js
class Card {
  constructor(name, cardClass, faction, stats, ability = "", rarity = "common") {
    this.name = name;
    this.cardClass = cardClass;           // Warrior, Mage, Tank, Rouge, etc.
    this.faction = faction;     // Future use: Shadowborn, Emberlight, etc.
    this.stats = stats;           // object with all 5 stats
    this.ability = ability;     // Optional effect text
    this.rarity = rarity;       // Common, Uncommon, Rare, Super-Rare, Ultra-Rare, Epic, Legendary, Mythic
  }

  getStat(statName) {
    return this.stats[statName] || 0;
  }

   describe() {
    return `${this.name} [${this.cardClass}] (${this.rarity})\n` +
      `Faction: ${this.faction}\n` +
      `STR: ${this.stats.Strength}, DEX: ${this.stats.Dexterity}, CON: ${this.stats.Constitution},\n` +
      `INT: ${this.stats.Intelligence}, CHA: ${this.stats.Charisma}\n` +
      `Ability: ${this.ability}`;
  }
}

module.exports = Card;
