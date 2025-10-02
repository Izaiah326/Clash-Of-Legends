const Card = require('./card');

const sampleCards = [
  new Card(
    "Ragnar Ironfist",
    "Warrior",
    "Emberlight",
    {
      Strength: 90,
      Dexterity: 60,
      Constitution: 85,
      Intelligence: 40,
      Charisma: 50,
    },
    "Berserker Rage: +10 STR when HP is below 50%",
    "Rare"
  ),

  new Card(
    "Selene Nightshade",
    "Assassin",
    "Shadowborn",
    {
      Strength: 65,
      Dexterity: 95,
      Constitution: 45,
      Intelligence: 70,
      Charisma: 60,
    },
    "Backstab: Deals double damage if enemy is a Guardian.",
    "Epic"
  ),

  new Card(
    "Aeris Starwind",
    "Mage",
    "Skydwellers",
    {
      Strength: 30,
      Dexterity: 55,
      Constitution: 40,
      Intelligence: 95,
      Charisma: 80,
    },
    "Arcane Pulse: +15 INT in magic rounds.",
    "Legendary"
  )
];

module.exports = sampleCards;
