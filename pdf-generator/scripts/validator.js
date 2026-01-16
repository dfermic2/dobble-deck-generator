


function validateDeck(deck, n) {
  const size = n * n + n + 1;
  if (deck.length !== size) {
    console.log("Dobble deck is not valid! Wrong number of cards");
    return false;
  }

  for (let i = 0; i < size; i++) {
    if (deck[i].length !== n + 1) {
      console.log("Dobble deck is not valid! Wrong number of icons on a card");
      return false;
    }

    for (let j = i + 1; j < size; j++) {
      const cardOne = deck[i];
      const cardTwo = deck[j];
      const cardsSet = new Set([...cardOne, ...cardTwo]);

      if (cardsSet.size !== 2 * (n + 1) - 1) {
        console.log("Dobble deck is not valid! Some cards share more icons or don't share any");
        return false;
      }
    }
  }

  console.log("Dobble deck is valid!");
  return true;
}

export default validateDeck;