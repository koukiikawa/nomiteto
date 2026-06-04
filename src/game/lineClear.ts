import type { Board } from "./generateBoard";

export function clearLines(board: Board): Board {
  const width = board[0].length;

  const remainingRows = board.filter((row) =>
    row.some((cell) => cell === 0)
  );

  const clearedCount =
    board.length - remainingRows.length;

  const emptyRows = Array.from(
    { length: clearedCount },
    () => Array(width).fill(0)
  );

  return [...emptyRows, ...remainingRows];
}