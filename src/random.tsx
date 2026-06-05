import { useState } from 'react';

function RandomNumberGenerator() {
  const [randomNumber, setRandomNumber] = useState<number | null>(null);

  const generateRandomNumber = () => {
    const number = Math.floor(Math.random() * 100) + 1;
    setRandomNumber(number);
  };

  return (
    <div className="container">
      <h1>Random Number Generator</h1>
<div className="counterBox">
      <button className="randomButton" onClick={generateRandomNumber}>
        Generate Number
      </button>

      {randomNumber !== null && (
        <div  className= "genum">
          <h2>Generated Number: {randomNumber}</h2>

          {randomNumber % 2 === 0 ? (
            <p className="evenNumber" >
               The number is Even.
            </p>
          ) : (
            <p className="oddNumber" >
              The number is Odd.
            </p>
          )}

         
        </div>
    
      )}
      </div>
    </div>
  );
}


export  default RandomNumberGenerator;

