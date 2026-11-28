import Dice from "./components/Dice";
import { useState } from "react";
import { nanoid } from "nanoid";

function App() {
  const [dice, setDice] = useState(generateAllNewDice);

  function generateAllNewDice() {
    const newDice = [];
    for (let i = 0; i < 10; i++) {
      const randNum = Math.floor(Math.random() * 6 + 1);
      newDice.push({ id: nanoid(), value: randNum, isHeld: false });
    }
    return newDice;
  }

  function rollDice() {
    setDice((prevDice) =>
      prevDice.map((die) =>
        die.isHeld === false
          ? { ...die, value: Math.floor(Math.random() * 6 + 1) }
          : die,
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
      <div className="dice-container">{diceEl}</div>
      <button className="roll-dice" onClick={rollDice}>
        Roll
      </button>
    </main>
  );
}
export default App;
