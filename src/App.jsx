import Dice from "./components/Dice";
import { useState } from "react";

function App() {
  function generateAllNewDice() {
    const newDice = [];
    for (let i = 0; i < 10; i++) {
      const randNum = Math.floor(Math.random() * 6 + 1);
      newDice.push(randNum);
    }
    return newDice;
  }

  const [dice, setDice] = useState(generateAllNewDice);

  const diceEl = dice.map((die) => {
    return <Dice value={die} />;
  });

  return (
    <main>
      <div className="dice-container">{diceEl}</div>
    </main>
  );
}
export default App;
