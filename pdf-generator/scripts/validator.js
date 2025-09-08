import mapIcons from "./generator.js";

function validateDeck() {
  const deck = mapIcons();

  if (deck.length !== 57) {
    console.log("Dobble deck is not valid! Wrong number of cards");
    return;
  }

  for (let i = 0; i < 57; i++) {
    if (deck[i].length !== 8) {
      console.log("Dobble deck is not valid! Wrong number of icons on a card");
      return;
    }

    for (let j = i + 1; j < 57; j++) {
      const cardOne = deck[i];
      const cardTwo = deck[j];
      const cardsSet = new Set([...cardOne, ...cardTwo]);

      if (cardsSet.size !== 15) {
        console.log("Dobble deck is not valid!");
        return;
      }
    }
  }

  console.log("Dobble deck is valid! :D");
}

validateDeck();
