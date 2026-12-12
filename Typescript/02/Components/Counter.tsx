import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const [msg, setMsg] = useState(false);
  function increment() {
    setCount(count + 1);
  }
  function decrement() {
    if (count > 0) {
      setCount(count - 1);
    } else {
      setMsg(true);
      setTimeout(() => {
        setMsg(false);
      }, 1000);
    }
  }

  return (
    <div>
      <h3>count: {count}</h3>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <p>{msg && <span>number cannot be decremented</span>}</p>
    </div>
  );
}

export default Counter;
