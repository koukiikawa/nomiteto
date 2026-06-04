export const WIDTH = 10;
export const HEIGHT = 20;
export const GENERATED_ROWS = 15;

import type { TetrominoType } from "./tetrominoes";

export type Cell =
  | 0
  | TetrominoType;

export type Board = Cell[][];

export function generateBoard(): Board {
  const board = Array.from(
    { length: HEIGHT },
    () => Array(WIDTH).fill(0)
  );

  let pathX = Math.floor(Math.random() * WIDTH);

  for (
    let y = HEIGHT - 1;
    y >= HEIGHT - GENERATED_ROWS;
    y--
  ) {
    board[y].fill(1);

    const move =
      [-1, 0, 1][Math.floor(Math.random() * 3)];

    pathX = Math.max(
      0,
      Math.min(WIDTH - 1, pathX + move)
    );

    board[y][pathX] = 0;

    if (Math.random() < 0.3) {
      const extra =
        pathX + (Math.random() < 0.5 ? -1 : 1);

      if (extra >= 0 && extra < WIDTH) {
        board[y][extra] = 0;
      }
    }
  }

  return board;
}