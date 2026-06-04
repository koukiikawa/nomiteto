import { useEffect,useState } from "react";
import BoardView from "./components/Board";
import { generateBoard } from "./game/generateBoard";
import { drawCard, type CardType } from "./game/drawCard";
import TetrominoPreview from "./components/TetrominoPreview";
import {
  canPlacePiece,
  placePiece
} from "./game/placePiece";
import { clearLines } from "./game/lineClear";
import { canPlaceAnywhere } from "./game/canPlaceAnywhere";

function App() {
  const [board, setBoard] = useState(generateBoard());
  const [rotation, setRotation] = useState(0);
  const [currentCard, setCurrentCard] =
    useState<CardType | null>(null);
  const [holdCard, setHoldCard] =
  useState<CardType | null>(null);
  const [aceSelecting, setAceSelecting] = useState(false);
  const [timeLeft, setTimeLeft] = useState(5);
  const [currentPlayer, setCurrentPlayer] = useState(1);
  
function nextPlayer() {
  setCurrentPlayer((prev) =>
    prev === 4 ? 1 : prev + 1
  );
}
    useEffect(() => {
      if (!currentCard) return;
      const timer = setInterval(() => {

        setTimeLeft((prev) => {

          if (prev <= 1) {

            alert("時間切れ！");
            nextPlayer();

            setCurrentCard(null);
            setRotation(0);

            return 5;
          }

          return prev - 1;
        });

      }, 1000);

      return () => clearInterval(timer);

    }, [currentCard]);
    function isBoardCleared(
  boardToCheck: typeof board
) {
  return boardToCheck.every((row) =>
    row.every((cell) => cell === 0)
  );
}
  return (
    <div
      style={{
        maxWidth: "420px",
        margin: "0 auto",
        padding: "8px",
        textAlign: "center",
      }}
    >
        <h1
          style={{
            margin: "4px 0",
            fontSize: "28px",
          }}
        >
          テトリス???
        </h1>
      <div
        style={{
          textAlign: "center",
          fontSize: "32px",
          fontWeight: "bold",
          marginBottom: "10px",
        }}
      >
        プレイヤー {currentPlayer}
      </div>
      <button
        onClick={() => setBoard(generateBoard())}
      >
        新規盤面
      </button>

      <button
        style={{
          width: "100%",
          height: "60px",
          fontSize: "20px",
          fontWeight: "bold",
          marginBottom: "12px",
        }}
        disabled={
          currentCard !== null ||
          aceSelecting
        }
        onClick={() => {

          const card = drawCard();

          if (card === "JOKER") {
            alert("JOKER！ターンスキップ！");
            nextPlayer();
            return;
          }

          if (card === "ACE") {
            setAceSelecting(true);
            return;
          }

          if (!canPlaceAnywhere(board, card)) {
            alert("💀 GAME OVER");
            return;
          }

          setTimeLeft(5);
          setCurrentCard(card);

        }}
      >
      カードを引く
      </button>
      <div
  style={{
    display: "flex",
    gap: "8px",
    marginTop: "12px",
    marginBottom: "12px",
  }}
>
  <button
    style={{
      flex: 1,
      height: "50px",
      fontSize: "18px",
      fontWeight: "bold",
    }}
    onClick={() =>
      setRotation((r) => (r + 1) % 4)
    }
  >
    ↻ 回転
  </button>

  <button
    style={{
      flex: 1,
      height: "50px",
      fontSize: "18px",
      fontWeight: "bold",
    }}
    onClick={() => {

      if (!currentCard) return;

      if (!holdCard) {

        setHoldCard(currentCard);
        setCurrentCard(null);

      } else {

        const temp = holdCard;

        setHoldCard(currentCard);
        setCurrentCard(temp);
      }
    }}
  >
    ホールド
  </button>
</div>
      <h2>
        {currentCard
          ? `現在のカード: ${currentCard}`
          : "カード未抽選"}
      </h2>
      {
        currentCard && (
          <div
            style={{
              textAlign: "center",
              fontSize: "28px",
              fontWeight: "bold",
              color:
                timeLeft <= 2
                  ? "red"
                  : "black",
            }}
          >
            ⏳ {timeLeft}
          </div>
        )
      }
      {
  aceSelecting && (
    <div>
      <h3>好きなミノを選択</h3>

      {(["I","O","T","S","Z","J","L"] as const ).map(
        (piece) => (
          <button
            onClick={() => {
              if (
                !canPlaceAnywhere(
                  board,
                  piece
                )
              ) {
                alert("💀 GAME OVER");
                return;
              }
              setTimeLeft(5);
              setCurrentCard(
                piece as CardType
              );
              setAceSelecting(false);
            }}
          >
            {piece}
          </button>
        )
      )}
    </div>
  )
}
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        marginBottom: "20px",
      }}
    >
      <div>
        <h3>ホールド</h3>

        {holdCard &&
          holdCard !== "ACE" &&
          holdCard !== "JOKER" && (
            <TetrominoPreview
              type={holdCard}
              rotation={0}
            />
          )}
      </div>

      <div>
        <h3>現在カード</h3>

        {currentCard &&
          currentCard !== "ACE" &&
          currentCard !== "JOKER" && (
            <TetrominoPreview
              type={currentCard}
              rotation={rotation}
            />
          )}
      </div>
</div>

<div
  style={{
    maxHeight: "60vh",
    overflowY: "auto",
  }}
></div>
      <BoardView
  board={board}
  onCellClick={(row, col) => {

    if (
      currentCard &&
      currentCard !== "ACE" &&
      currentCard !== "JOKER"
    ) {

      if (
        canPlacePiece(
          board,
          currentCard,
          row,
          col,
          rotation
        )
      ) {

        const newBoard = placePiece(
          board,
          currentCard,
          row,
          col,
          rotation
        );

const clearedBoard =
  clearLines(newBoard);

setBoard(clearedBoard);

if (isBoardCleared(clearedBoard)) {
  alert("🎉 飲みテトクリア！");
  setBoard(generateBoard());
}

setCurrentCard(null);
setRotation(0);
setTimeLeft(5);
nextPlayer();
      }
    }
  }}
/>
    </div>
  );
}

export default App;