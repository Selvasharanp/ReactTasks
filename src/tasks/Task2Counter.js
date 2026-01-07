import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="counter-box">
      <h1>Counter Application</h1>
      <h2>{count}</h2>

      <button
        className="increment"
        onClick={() => setCount(count + 1)}
      >
        Increment
      </button>

      <button
        className="decrement"
        onClick={() => setCount(count - 1)}
      >
        Decrement
      </button>

      <button
        className="reset"
        onClick={() => setCount(0)}
      >
        Reset
      </button>
    </div>
  );
}

export default App;
