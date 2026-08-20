import { useState } from "react";
import { Button } from "antd";
import "./App.css";

function App() {
  const [count, setCount] = useState(() => {
    return Number(localStorage.getItem("count")) || 0;
  });

  const increment = () => {
    setCount((prev) => {
      const newCount = prev + 1;
      localStorage.setItem("count", newCount);
      return newCount;
    });
  };

  const decrement = () => {
    setCount((prev) => {
      const newCount = prev - 1;
      localStorage.setItem("count", newCount);
      return newCount;
    });
  };

  const reset = () => {
    localStorage.setItem("count", 0);
    setCount(0);
  };

  return (

    <div className="container">
      <div className="card">
        <h2>Counter App</h2>

        <h1>{count}</h1>

        <div className="btns">
          <Button type="primary" onClick={increment}>
            ➕ Increment
          </Button>

          <Button danger onClick={decrement}>
            ➖ Decrement
          </Button>

          <Button onClick={reset}>
            🔄 Reset
          </Button>
        </div>
      </div>
    </div>
  );
}

export default App;