const moves = [
  [1, 2],
  [2, 1],
  [2, -1],
  [1, -2],
  [-1, -2],
  [-2, -1],
  [-2, 1],
  [-1, 2],
];

function getPossibleMoves(position) {
  const [x, y] = position;

  return moves
    .map(([dx, dy]) => [x + dx, y + dy])
    .filter(([x, y]) => x >= 0 && x <= 7 && y >= 0 && y <= 7);
}

function isValidPosition(position) {
  return (
    Array.isArray(position) &&
    position.length === 2 &&
    position.every(
      (coordinate) =>
        Number.isInteger(coordinate) && coordinate >= 0 && coordinate <= 7,
    )
  );
}

function knightMoves(start, end) {
  if (!isValidPosition(start) || !isValidPosition(end)) {
    throw new Error('Invalid chessboard position');
  }
  const queue = [
    {
      position: start,
      path: [start],
    },
  ];

  const visited = new Set();
  visited.add(start.toString());

  while (queue.length > 0) {
    const current = queue.shift();

    const [x, y] = current.position;
    const [targetX, targetY] = end;

    if (x === targetX && y === targetY) {
      return current.path;
    }

    const possibleMoves = getPossibleMoves(current.position);

    for (const move of possibleMoves) {
      const key = move.toString();

      if (!visited.has(key)) {
        visited.add(key);

        queue.push({
          position: move,
          path: [...current.path, move],
        });
      }
    }
  }
  return null;
}

function showPath(start, end) {
  const path = knightMoves(start, end);

  console.log(`You made it in ${path.length - 1} moves! Here's your path:`);

  path.forEach((position) => {
    console.log(position);
  });
}

console.log('PRUEBA 1');
showPath([0, 0], [1, 2]);

console.log('PRUEBA 2');
showPath([0, 0], [3, 3]);

console.log('PRUEBA 3');
showPath([0, 0], [7, 7]);

console.log('PRUEBA 4');
showPath([3, 3], [4, 3]);

console.log('PRUEBA 5: misma posición');
showPath([3, 3], [3, 3]);

console.log('PRUEBA 6: posición inválida');
try {
  knightMoves([0, 0], [8, 8]);
} catch (error) {
  console.log(error.message);
}
