import Dice from "./components/Dice";

function App() {
  function generateAllNewDice() {
    const newDice = [];

    for (let i = 0; i < 10; i++) {
      const randNum = Math.floor(Math.random() * 6 + 1);
      newDice.push(randNum);
    }

    return newDice;
  }

  console.log(generateAllNewDice());

  return (
    <main>
      <div className="dice-container">
        <Dice value={1} />
        <Dice value={2} />
        <Dice value={3} />
        <Dice value={6} />
        <Dice value={6} />
        <Dice value={1} />
        <Dice value={4} />
        <Dice value={5} />
        <Dice value={5} />
        <Dice value={1} />
      </div>
    </main>
  );
}
export default App;
