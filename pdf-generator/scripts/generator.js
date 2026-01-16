import icons from "./data/icons.json" assert { type: "json" };

function generateCardsIds() {
  const differenceSet = [0, 1, 3, 13, 32, 36, 43, 52];

  const cardsIds = [];
  for (let i = 0; i < 57; i++) {
    cardsIds.push([]);
  }

  for (let i = 0; i < 57; i++) {
    for (let j = 0; j < 8; j++) {
      let cardId = (differenceSet[j] + i) % 57;
      cardsIds[i].push(cardId);
    }
  }

  return cardsIds;
}

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function mapIcons() {
  const deckIds = generateIds();

  let deck = [];

  for (let i = 0; i < 57; i++) {
    const mappedCard = deckIds[i].map((id) => {
      return icons.find((icon) => icon.iconId === id).url;
    });
    const finalCard = shuffleArray([...mappedCard]);
    deck.push([...finalCard]);
  }

  return deck;
}

mapIcons();
