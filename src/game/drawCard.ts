import type { TetrominoType } from "./tetrominoes";

export type CardType =
  | TetrominoType
  | "ACE"
  | "JOKER";

const cards: CardType[] = [
  "I",
  "O",
  "T",
  "S",
  "Z",
  "J",
  "L",
  "ACE",
  "JOKER"
];

export function drawCard(): CardType {
  const randomIndex = Math.floor(
    Math.random() * cards.length
  );

  return cards[randomIndex];
}