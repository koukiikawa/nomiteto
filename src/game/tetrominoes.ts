export type TetrominoType =
  | "I"
  | "O"
  | "T"
  | "S"
  | "Z"
  | "J"
  | "L";

export const TETROMINOES = {
  I: [
    [1, 1, 1, 1]
  ],

  O: [
    [1, 1],
    [1, 1]
  ],

  T: [
    [1, 1, 1],
    [0, 1, 0]
  ],

  S: [
    [0, 1, 1],
    [1, 1, 0]
  ],

  Z: [
    [1, 1, 0],
    [0, 1, 1]
  ],

  J: [
    [1, 0, 0],
    [1, 1, 1]
  ],

  L: [
    [0, 0, 1],
    [1, 1, 1]
  ]

  
};

export const TETROMINO_COLORS = {
  I: "#00BCD4", // 水色
  O: "#FFEB3B", // 黄色
  T: "#9C27B0", // 紫
  S: "#4CAF50", // 緑
  Z: "#F44336", // 赤
  J: "#3F51B5", // 青
  L: "#FF9800", // オレンジ
};

export function rotateShape(
  shape: number[][]
): number[][] {
  return shape[0].map((_, colIndex) =>
    shape.map((row) => row[colIndex]).reverse()
  );
}
export function getRotatedShape(
  type: TetrominoType,
  rotation: number
): number[][] {

  let shape = TETROMINOES[type];

  for (let i = 0; i < rotation; i++) {
    shape = rotateShape(shape);
  }

  return shape;
}