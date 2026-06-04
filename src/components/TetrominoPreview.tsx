import {
  TETROMINOES,
  rotateShape,
  TETROMINO_COLORS,
  type TetrominoType,
} from "../game/tetrominoes";

type Props = {
  type: TetrominoType;
  rotation: number;
};

export default function TetrominoPreview({
  type,
  rotation,
}: Props) {

  let shape = TETROMINOES[type];
  const color = TETROMINO_COLORS[type];

  for (let i = 0; i < rotation; i++) {
    shape = rotateShape(shape);
  }

  return (
    <div>
      {shape.map((row, rowIndex) => (
        <div
          key={rowIndex}
          style={{
            display: "flex",
          }}
        >
          {row.map((cell, colIndex) => (
            <div
              key={colIndex}
              style={{
                width: 24,
                height: 24,
                border: "1px solid #333",
                background: cell
                  ? color
                  : "transparent",
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}