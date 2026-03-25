import { useState } from "react";

function App() {
  let [counter, setCounter] = useState(0);

  const increaseCounter = () => {
    if (counter == 20) {
      setCounter(counter);
    } else {
      setCounter(counter + 1);
    }
  };
  const decreaseCounter = () => {
    if (counter ==0) {
      setCounter(counter)
    }else{
      setCounter(counter - 1)
    }
  };
  return (
    <>
      <h2>Pratap Codes</h2>
      <button onClick={increaseCounter}>
        Increase counter:{counter}{" "}
      </button>{" "}
      <br />
      <br />
      <button onClick={decreaseCounter}>Decrease counter:{counter} </button>
    </>
  );
}

export default App;
