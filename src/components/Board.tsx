import type { Board } from "../game/generateBoard";
import {getRotatedShape,TETROMINO_COLORS,type TetrominoType} from "../game/tetrominoes";

type Props = {
  board: Board;

  previewPiece?: TetrominoType | null;
  previewRow?: number;
  previewCol?: number;
  previewRotation?: number;

  onCellClick?: (
    row: number,
    col: number
  ) => void;
};

export default function BoardView({board,previewPiece,previewRow,previewCol,previewRotation = 0,onCellClick}: Props) {
const previewCells = new Set<string>();
if (
  previewPiece &&
  previewRow !== undefined &&
  previewCol !== undefined
) {
  const shape = getRotatedShape(
    previewPiece,
    previewRotation
  );

  for (let r = 0; r < shape.length; r++) {
    for (let c = 0; c < shape[r].length; c++) {
      if (!shape[r][c]) continue;
      previewCells.add(
  `${previewRow + r}-${previewCol + c}`
      );
    }
  }
}
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(10, 24px)",
        gap: "1px",
        width: "fit-content",
        margin: "0 auto",
      }}
    >
      {board.map((row, rowIndex) =>
        row.map((cell, colIndex) => (
          <div
            key={`${rowIndex}-${colIndex}`}
            onClick={() =>
              onCellClick?.(rowIndex, colIndex)
            }
            style={{
              width: 24,
              height: 24,
              border: "1px solid #333",
              background:cell !== 0
            ? TETROMINO_COLORS[cell]
            : previewCells.has(
                `${rowIndex}-${colIndex}`
              )
            ? "rgba(0,0,0,0.2)"
            : "#fff",
            }}
          />
        ))
      )}
    </div>
  );
}