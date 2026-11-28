function Dice(props) {
  const styles = {
    backgroundColor: props.isHeld ? "#59E391" : "white",
  };

  return (
    <button className="dice-btn" style={styles}>
      {props.value}
    </button>
  );
}

export default Dice;
