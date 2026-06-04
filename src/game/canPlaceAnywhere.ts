import type { Board } from "./generateBoard";
import { type TetrominoType} from "./tetrominoes";
import { canPlacePiece } from "./placePiece";

export function canPlaceAnywhere(
  board: Board,
  piece: TetrominoType
): boolean {

  for (let rotation = 0; rotation < 4; rotation++) {

    for (
      let row = 0;
      row < board.length;
      row++
    ) {
      for (
        let col = 0;
        col < board[0].length;
        col++
      ) {

        if (
          canPlacePiece(
            board,
            piece,
            row,
            col,
            rotation
          )
        ) {
          return true;
        }
      }
    }
  }

  return false;
}