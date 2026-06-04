import type { Board } from "./generateBoard";
import {getRotatedShape,type TetrominoType} from "./tetrominoes";

export function canPlacePiece(
  board: Board,
  piece: TetrominoType,
  startRow: number,
  startCol: number,
  rotation: number
): boolean {
  const shape = getRotatedShape(
  piece,
  rotation
);

  for (let r = 0; r < shape.length; r++) {
    for (let c = 0; c < shape[r].length; c++) {

      if (!shape[r][c]) continue;

      const boardRow = startRow + r;
      const boardCol = startCol + c;

      // 盤面外
      if (
        boardRow < 0 ||
        boardRow >= board.length ||
        boardCol < 0 ||
        boardCol >= board[0].length
      ) {
        return false;
      }

      // 既存ブロックと衝突
      if (board[boardRow][boardCol]) {
        return false;
      }
    }
  }

  let hasSupport = false;

for (let r = 0; r < shape.length; r++) {
  for (let c = 0; c < shape[r].length; c++) {

    if (!shape[r][c]) continue;

    const boardRow = startRow + r;
    const boardCol = startCol + c;

    // 一番下なら支えあり
    if (boardRow === board.length - 1) {
      hasSupport = true;
      continue;
    }

    // 真下にブロックがある
    if (board[boardRow + 1][boardCol]) {
      hasSupport = true;
    }
  }
}

if (!hasSupport) {
  return false;
}
  return true;
}
export function placePiece(
  board: Board,
  piece: TetrominoType,
  startRow: number,
  startCol: number,
  rotation: number
): Board {

  const newBoard = board.map(row => [...row]);

  const shape = getRotatedShape(
  piece,
  rotation
);

  for (let r = 0; r < shape.length; r++) {
    for (let c = 0; c < shape[r].length; c++) {

      if (!shape[r][c]) continue;

      newBoard[startRow + r][startCol + c] = piece;
    }
  }

  return newBoard;
}