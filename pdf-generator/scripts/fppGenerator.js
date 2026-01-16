import validateDeck from "./validator.js";
import icons from "./data/icons.json" assert { type: "json" };

function generateIncidenceMatrix(n) {
  const matrixSize = n * n + n + 1;
  let matrix = Array.from({ length: matrixSize }, () =>
    Array(matrixSize).fill(0)
  );

  //First card - line at infinity
  for (let i = 0; i <= n; i++) {
    matrix[0][i] = 1;
  }

  //First n cards - vertical
  for (let i = 1; i <= n; i++) {
    matrix[i][0] = 1;
    for (let j = i * n + 1; j <= n * i + n; j++) {
      matrix[i][j] = 1;
    }
  }

  //Rest of the cards - the affine plane
  let row = n + 1;

  //Loop through the card we made first (at infinity)
  for (let i = 1; i <= n; i++) {
    //Loop through the set of cards with the same vanishing point
    for (let j = 1; j <= n; j++) {
      //Add the first symbol, the "vanishing point"
      matrix[row][i] = 1;

      //Loop through the single card/row being created
      for (let k = 1; k <= n; k++) {
        const symbol =
          n + 1 + n * (k - 1) + (((i - 1) * (k - 1) + (j - 1)) % n);
        matrix[row][symbol] = 1;
      }
      row++;
    }
  }
  console.log(matrix);
  return matrix;
}

function createIdArrays(matrix) {
  let idArrays = [];
  for (let i = 0; i < matrix.length; i++) {
    let ids = [];
    for (let j = 0; j < matrix.length; j++) {
      if (matrix[i][j] === 1) ids.push(j + 1);
    }
    idArrays.push(ids);
  }
  return idArrays;
}

function mapIcons(idArrays) {
  let deck = [];

  for (let i = 0; i < idArrays.length; i++) {
    const mappedCard = idArrays[i].map((id) => {
      return icons.find((icon) => icon.iconId === id).url;
    });
    deck.push([...mappedCard]);
  }
  return deck;
}

function checkDeck(n) {
  const matrix = generateIncidenceMatrix(n);
  const idArrays = createIdArrays(matrix);
  validateDeck(idArrays, n);

  mapIcons(idArrays);
}

generateIncidenceMatrix(7);
//checkDeck(7);
