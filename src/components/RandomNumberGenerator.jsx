import React, { useState } from "react";

const RandomNumberGenerator = () => {
  const [number, setNumber] = useState(null);

  const generateRandomNumber = () => {
    const random = Math.floor(Math.random() * 100) + 1;
    setNumber(random);
  };

  return (
    <div>
      <h2>Random Number Generator</h2>

      {number === null ? (
        <p>No number generated yet</p>
      ) : (
        <p>Generated Number: {number}</p>
      )}

      <button onClick={generateRandomNumber}>
        Generate Random Number
      </button>
    </div>
  );
};

export default RandomNumberGenerator;
