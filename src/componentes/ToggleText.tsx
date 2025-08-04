import React, { useState } from 'react';

const ToggleText: React.FC = () => {
  const [showFirstText, setShowFirstText] = useState<boolean>(true);
  
  const firstText = "Texto inicial - Clique no botão para alterar";
  const secondText = "Texto alternado - Clique novamente para voltar";
  
  const toggleText = () => {
    setShowFirstText(!showFirstText);
  };
  
  return (
    <div className="toggle-container">
      <p className="text-display">
        {showFirstText ? firstText : secondText}
      </p>
      <button 
        className="toggle-button" 
        onClick={toggleText}
      >
        Alternar Texto
      </button>
    </div>
  );
};

export default ToggleText;