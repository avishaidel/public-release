import React, { useState } from "react";

/**
 * A simple counter component with increment functionality.
 * TODO: Add decrement functionality.
 */
const CounterComponent = () => {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount(count + 1);
  };

  return (
    <div className="counter-container">
      <h1>Counter</h1>
      <p className="count-display">Count: {count}</p>
      <div className="button-group">
        <button onClick={handleIncrement}>Increment</button>
        {/* Add decrement button here */}
      </div>
    </div>
  );
};

export default CounterComponent;
