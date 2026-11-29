import Dice from "./components/Dice";
import { useEffect, useState, useRef } from "react";
import { nanoid } from "nanoid";
import Confetti from "react-confetti";
import { useWindowSize } from "react-use";

function App() {
  const { width, height } = useWindowSize();
  const [dice, setDice] = useState(() => generateAllNewDice());
  const gameWon =
    dice.every((die) => die.isHeld) &&
    dice.every((die) => die.value === dice[0].value);
  const newGameRef = useRef(null);

  useEffect(() => {
    if (gameWon) {
      newGameRef.current.focus();
    }
  }, [gameWon]);

  function generateAllNewDice() {
    const newDice = [];
    for (let i = 0; i < 10; i++) {
      const randNum = Math.floor(Math.random() * 6 + 1);
      newDice.push({ id: nanoid(), value: randNum, isHeld: false });
    }
    return newDice;
  }

  function newGame() {
    setDice(generateAllNewDice);
  }

  function rollDice() {
    setDice((prevDice) =>
      prevDice.map((die) =>
        die.isHeld ? die : { ...die, value: Math.floor(Math.random() * 6 + 1) },
      ),
    );
  }

  function hold(id) {
    setDice((prevDice) =>
      prevDice.map((die) =>
        die.id === id ? { ...die, isHeld: !die.isHeld } : die,
      ),
    );
  }

  const diceEl = dice.map((die) => {
    return (
      <Dice
        key={die.id}
        value={die.value}
        isHeld={die.isHeld}
        hold={hold}
        id={die.id}
      />
    );
  });

  return (
    <main>
      {gameWon && <Confetti width={width} height={height} />}
      <div aria-live="polite" className="sr-only">
        {gameWon && (
          <p>Congratulations! You won! Press "New Game" to start again.</p>
        )}
      </div>
      <h1 className="title">Tenzies</h1>
      <p className="instructions">
        Roll until all dice are the same. Click each die to freeze it at its
        current value between rolls.
      </p>
      <div className="dice-container">{diceEl}</div>
      <button
        className="roll-dice"
        onClick={gameWon ? newGame : rollDice}
        ref={newGameRef}
      >
        {gameWon ? "New Game" : "Roll"}
      </button>
    </main>
  );
}
export default App;
