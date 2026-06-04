import type { Board } from "../game/generateBoard";
import {TETROMINO_COLORS} from "../game/tetrominoes";

type Props = {
  board: Board;
  onCellClick?: (
    row: number,
    col: number
  ) => void;
};

export default function BoardView({
  board,
  onCellClick,
}: Props) {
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
              background: cell === 0
                          ? "#fff"
                          : TETROMINO_COLORS[cell],
            }}
          />
        ))
      )}
    </div>
  );
}