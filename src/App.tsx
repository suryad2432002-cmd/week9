import { useState } from 'react';

function CounterApp() {
  
  const [count, setCount] = useState(0);

 
  const increment = () => {
    setCount(count+ 1);
  };

  const decrement = () => {
    setCount(count - 1);
    
  };

  const reset = () => {
    setCount(0);
  };


  return (
    <div className="container">
      <h1 className="title">React Counter App</h1>
      
      <div className="counterBox">
        <span className="countText">{count}</span>
      </div>

      <div className="buttonContainer">
        <button onClick={decrement} className="button">
          Decrease
        </button>
        <button onClick={reset} className="resetButton">
          Reset
        </button>
        <button onClick={increment} className="button">
          Increase
        </button>
      </div>
    </div>
  );
}

export default CounterApp;
