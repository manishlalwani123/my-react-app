import React, { useEffect, useState } from "react";
import "./counter.css";




const Counter: React.FC = () => {
  const [count, setCount] = useState<number>(0);
  const [show, setShow] = useState<boolean>(true);

  // Runs once when component loads
  useEffect(() => {
    console.log("Counter Mounted");
  }, []);

  // Runs every time count changes
  useEffect(() => {
    console.log("Count Updated:", count);
  }, [count]);

  const handleIncrement = () => {
    setCount(count + 1);
  };

  const handleDecrement = () => {
    if (count === 0) return;
    setCount(count - 1);
  };

  return (
    <div className="counter">
      <h2>Counter</h2>

      <button onClick={() => setShow(!show)}>
        {show ? "Hide Counter" : "Show Counter"}
      </button>

      {show && (
        <div className="box">
          <h3>{count}</h3>

          <button onClick={handleIncrement}>Increase</button>
          <button onClick={handleDecrement}>Decrease</button>
        </div>
      )}
    </div>
  );
};

export default Counter;
