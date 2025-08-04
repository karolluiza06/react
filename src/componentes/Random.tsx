import React, { useState } from 'react';

// Garante que o TypeScript reconheça Math como o objeto global
declare const Math: Math;

const Random: React.FC = () => {
  const [randomNumber, setRandomNumber] = useState<number | null>(null);

  const generateRandomNumber = () => {
    const min = 0;
    const max = 100;
    const newNumber = Math.floor(Math.random() * (max - min + 1)) + min;
    setRandomNumber(newNumber);
  };

  return (
    <div className="p-4 border rounded-lg shadow-md text-center">
      {randomNumber !== null ? (
        <p className="text-4xl font-bold text-blue-600 mb-4">{randomNumber}</p>
      ) : (
        <p className="text-lg text-gray-500 mb-4">Clique para sortear!</p>
      )}
      <button
        onClick={generateRandomNumber}
        className="px-6 py-2 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-75"
      >
        Sortear Número
      </button>
    </div>
  );
};

export default Random;