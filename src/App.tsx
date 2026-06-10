import { useEffect,useState } from "react";
import BoardView from "./components/Board";
import { generateBoard } from "./game/generateBoard";
import { drawCard, type CardType } from "./game/drawCard";
import TetrominoPreview from "./components/TetrominoPreview";
import { canPlacePiece,placePiece } from "./game/placePiece";
import { clearLines } from "./game/lineClear";
import { canPlaceAnywhere } from "./game/canPlaceAnywhere";

function App() {
  type SaveData = {
    board: typeof generateBoard extends () => infer T
      ? T
      : never;
    players: {
      name: string;
    }[];
    currentPlayer: number;
    drinkHistory: {
      player: string;
      drink: string;
    }[];
    holdCard: CardType | null;
    currentCard: CardType | null;
    rotation: number;
    gameStarted: boolean;
  };

const [board, setBoard] = useState(generateBoard());
const [rotation, setRotation] = useState(0);
const [currentCard, setCurrentCard] = useState< CardType | null>(null);
const [holdCard, setHoldCard] = useState< CardType | null>(null);
const [aceSelecting, setAceSelecting] = useState(false);
const [timeLeft, setTimeLeft] = useState(7);
const [currentPlayer, setCurrentPlayer] = useState(1);
const [showRules, setShowRules] = useState(true);
const [showResume, setShowResume] = useState(() => !!localStorage.getItem("nomiteto-save"));
const [players, setPlayers] = useState([{name: ""},]);
const [previewCol, setPreviewCol] = useState(4);
const [gameStarted, setGameStarted] = useState(false);
const [currentDrink, setCurrentDrink] = useState("");
const [drinkHistory, setDrinkHistory] = useState<{ player: string; drink: string; }[]>([]);
const [showHistory, setShowHistory] = useState(false);
const playerCount = players.length;

function nextPlayer() {
  setCurrentPlayer((prev) =>
    prev >= playerCount
      ? 1
      : prev + 1
  );
}
    useEffect(() => {
      if (!currentCard) return;

      const timer = setInterval(() => {
        setTimeLeft((prev) => {

          if (prev <= 1) {

  if (
    currentCard &&
    currentCard !== "ACE" &&
    currentCard !== "JOKER"
  ) {

    let dropRow = 0;

    while (
      canPlacePiece(
        board,
        currentCard,
        dropRow + 1,
        previewCol,
        rotation
      )
    ) {
      dropRow++;
    }

    const newBoard = placePiece(
      board,
      currentCard,
      dropRow,
      previewCol,
      rotation
    );

    setBoard(
      clearLines(newBoard)
    );
  }

  setCurrentCard(null);
  setRotation(0);

  setCurrentPlayer((prev) =>
    prev >= playerCount
      ? 1
      : prev + 1
  );
  return 7;
}

          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);

    }, [
  currentCard,
  playerCount,
  board,
  previewCol,
  rotation,
]);

useEffect(() => {
  const saveData: SaveData = {
    board,
    players,
    currentPlayer,
    drinkHistory,
    holdCard,
    currentCard,
    rotation,
    gameStarted,
  };

  localStorage.setItem(
    "nomiteto-save",
    JSON.stringify(saveData)
  );
}, [
  board,
  players,
  currentPlayer,
  drinkHistory,
  holdCard,
  currentCard,
  rotation,
  gameStarted,
]);
useEffect(() => {
  const saveData =
    localStorage.getItem("nomiteto-save");

  if (saveData) {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setShowResume(true);
  }
}, []);

    function isBoardCleared(boardToCheck: typeof board) 
    { return boardToCheck.every((row) => row.every((cell) => cell === 0));}


    let ghostRow = 0;
    if (
      currentCard &&
      currentCard !== "ACE" &&
      currentCard !== "JOKER"
    ) {
      while (
        canPlacePiece(
          board,
          currentCard,
          ghostRow + 1,
          previewCol,
          rotation
        )
      ) {
        ghostRow++;
        }
    }
  return (
  <>
  {
  showResume && (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.8)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 10000,
      }}
    >
      <div
        style={{
          background: "black",
          color: "black",
          padding: "20px",
          borderRadius: "12px",
          width: "90%",
          maxWidth: "400px",
          textAlign: "center",
        }}
      >
        <h2>
          前回のゲームがあります
        </h2>

        <button
          onClick={() => {

            const save =
              localStorage.getItem(
                "nomiteto-save"
              );

            if (!save) return;

            const data =
              JSON.parse(save);

            setBoard(data.board);
            setPlayers(data.players);
            setCurrentPlayer(
              data.currentPlayer
            );
            setDrinkHistory(
              data.drinkHistory
            );
            setHoldCard(
              data.holdCard
            );
            setCurrentCard(
              data.currentCard
            );
            setRotation(
              data.rotation
            );
            setGameStarted(
              data.gameStarted
            );

            setShowRules(false);
            setShowResume(false);
          }}
        >
          続きから
        </button>

        <button
          onClick={() => {

            localStorage.removeItem(
              "nomiteto-save"
            );

            setShowResume(false);

          }}
        >
          新しく開始
        </button>

      </div>
    </div>
  )
}
    {showRules && (
      <div
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.8)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 9999,
        }}
      >
        <div
          style={{
            background: "#222",
            color: "white",
            padding: "20px",
            borderRadius: "12px",
            width: "90%",
            maxWidth: "400px",
            textAlign: "left",
          }}
        >
          <h3>基本ルール</h3>

          <ul>
            <li>飲み物or料理を1つ食べ終わるごとにカードを引く</li>
            <li>7秒以内に駒を置く</li>
            <li>盤面に置けない状態になるとゲームオーバー</li>
            <li>盤面を全て消せばクリア</li>
            <li>黒がお邪魔ブロック 白が何も置かれていない状態</li>
          </ul>

          <h3>特殊カード</h3>

          <ul>
            <li>ACE：好きな駒を選択</li>
            <li>JOKER：ターンスキップ</li>
          </ul>

          <button
            style={{
              width: "100%",
              height: "50px",
              fontSize: "18px",
            }}
            onClick={() =>
              setShowRules(false)
            }
          >
            ゲーム開始
          </button>
        </div>
      </div>
    )}
    
    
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
      {
  !gameStarted && (
    <div>
      <h2>プレイヤー設定</h2>

      {players.map((player, index) => (
        <div
          key={index}
          style={{
            marginBottom: "12px",
          }}
        >
          <input
            placeholder="名前"
            value={player.name}
            onChange={(e) => {
              const newPlayers = [...players];
              newPlayers[index].name =
                e.target.value;
              setPlayers(newPlayers);
            }}
          />
        </div>
      ))}

      <button
        onClick={() =>
          setPlayers([
            ...players,
            {
              name: "",
            },
          ])
        }
      >
        ＋プレイヤー追加
      </button>

      <button
        onClick={() =>
          setGameStarted(true)
        }
      >
        ゲーム開始
      </button>
    </div>
  )
}
{
  gameStarted && (
    <>
      <div
        style={{
          textAlign: "center",
          fontSize: "32px",
          fontWeight: "bold",
          marginBottom: "10px",
        }}
      >
        {players[currentPlayer - 1]?.name}
      </div>
      <div
        style={{
          marginBottom: "12px",
        }}
      >
        <input
          style={{
            width: "100%",
            height: "40px",
            fontSize: "16px",
            boxSizing: "border-box",
          }}
          placeholder="何を飲んだ？ or 何を食べた？"
          value={currentDrink}
          onChange={(e) =>
            setCurrentDrink(e.target.value)
          }
        />
      </div>
      <button
        onClick={() => setBoard(generateBoard())}
      >
        新規盤面
      </button>

      <button
      
        style={{
          width: "100%",
          height: "52px",
          fontSize: "20px",
          fontWeight: "bold",
          marginBottom: "12px",
        }}
        disabled={
          currentCard !== null ||
          aceSelecting
        }
        onClick={() => {

          if (!currentDrink.trim()) {
            alert("何を飲食したか入力してください");
            return;
          }

          setDrinkHistory((prev) => [
            ...prev,
            {
              player: players[currentPlayer - 1].name,
              drink: currentDrink,
            },
          ]);

          setCurrentDrink("");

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

          setPreviewCol(4);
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
      height: "40px",
      fontSize: "18px",
      fontWeight: "bold",
    }}
    onClick={() => {

      if (!currentCard) return;

      if (!holdCard) {

        setHoldCard(currentCard);
        setCurrentCard(null);

        // 初回ホールドはターン終了
        setRotation(0);
        setTimeLeft(7);
        nextPlayer();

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
<div
  style={{
    display: "flex",
    gap: "8px",
    marginBottom: "12px",
    width: "100%",
  }}
>
  <button
    style={{
    flex: 1,
    height: "44px",
    fontSize: "24px",
    fontWeight: "bold",
    }}
    onClick={() =>
      setRotation((r) => (r + 1) % 4)
    }
  >
    ↻
  </button>
  <button
    style={{
      flex: 1,
      height: "44px",
      fontSize: "24px",
      fontWeight: "bold",
    }}
    onClick={() => {
    if (
      !currentCard ||
      currentCard === "ACE" ||
      currentCard === "JOKER"
    ) {
      return;
      }
    if (
      canPlacePiece(
      board,
      currentCard,
      0,
      previewCol - 1,
      rotation
      )
    ) {
      setPreviewCol(c => c - 1);
      }
}}
  >
    ←
  </button>

  <button
    style={{
      flex: 1,
      height: "44px",
      fontSize: "24px",
      fontWeight: "bold",
    }}
    onClick={() => {
    if (
      !currentCard ||
      currentCard === "ACE" ||
      currentCard === "JOKER"
    ) {
      return;
      }

    if (
      canPlacePiece(
      board,
      currentCard,
      0,
      previewCol + 1,
      rotation
    )
    ) {
      setPreviewCol(c => c + 1);
      }
}}
  >
    →
  </button>
</div>
<div
  style={{
    display: "flex",
    justifyContent: "center",
    marginBottom: "12px",
  }}
>
  <button
    style={{
      width: "160px",
      height: "50px",
      fontSize: "28px",
      fontWeight: "bold",
      backgroundColor: "#F44336",
      color: "white",
      border: "none",
      borderRadius: "12px",
    }}
    onClick={() => {
      if (
        !currentCard ||
        currentCard === "ACE" ||
        currentCard === "JOKER"
      ) {
        return;
        }

      let dropRow = 0;

      while (
        canPlacePiece(
          board,
          currentCard,
          dropRow + 1,
          previewCol,
          rotation
        )
      ) {
        dropRow++;
        }

      const newBoard = placePiece(
        board,
        currentCard,
        dropRow,
        previewCol,
        rotation
      );

      const clearedBoard = clearLines(newBoard);setBoard(clearedBoard);

      if (isBoardCleared(clearedBoard)) {
        alert("🎉 飲みテトクリア！");
        setBoard(generateBoard());
      }

      setCurrentCard(null);
      setRotation(0);
      setTimeLeft(5);

      nextPlayer();
    }}
  >
    ↓確定
  </button>
</div>
      <BoardView
        board={board}
        previewPiece={
          currentCard === "ACE" ||
          currentCard === "JOKER"
            ? null
            : currentCard
        }
        previewRow={ghostRow}
        previewCol={previewCol}
        previewRotation={rotation}
      />

      <button
        onClick={() =>
          setShowHistory(true)
        }
      >
        飲食履歴
      </button>
      {
  showHistory && (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.8)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999,
      }}
    >
      <div
        style={{
          background: "white",
          color: "black",
          padding: "20px",
          borderRadius: "12px",
          width: "90%",
          maxWidth: "400px",
        }}
      >
        <h2>飲食履歴</h2>

        {drinkHistory.map(
          (item, index) => (
            <div key={index}>
              {item.player}
              ：
              {item.drink}
            </div>
          )
        )}

        <button
          onClick={() =>
            setShowHistory(false)
          }
        >
          閉じる
        </button>
      </div>
    </div>
  )
}

      </>

        )
      }
          </div>
          
        </>
        );
}

export default App;