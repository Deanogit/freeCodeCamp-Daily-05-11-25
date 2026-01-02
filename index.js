// Matrix Builder
// Given two integers (a number of rows and a number of columns), return a matrix (an array of arrays) filled with zeros (0) of the given size.

// For example, given 2 and 3, return:

// [
//   [0, 0, 0],
//   [0, 0, 0]
// ]

// function buildMatrix(rows, cols) {
//   console.log(rows, cols);
//   const r = [];
//   const c = [];

//   for (let row = 0; row < rows; row++) {
//     for (let col = 0; col < cols; col++) {
//       r.push(row[col]);
//     }
//   }

//   console.log(r);
//   return r;
// }

function buildMatrix(rows, cols) {
  const matrix = []; // main container

  for (let i = 0; i < rows; i++) {
    const rowArray = []; // 1. create a row

    for (let j = 0; j < cols; j++) {
      rowArray.push(0); // 2. fill row with columns
    }

    matrix.push(rowArray); // 3. push row into matrix
  }

  return matrix;
}
