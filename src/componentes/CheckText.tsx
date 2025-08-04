import React, { useState } from 'react';

const CheckText: React.FC = () => {
  const [isChecked, setIsChecked] = useState<boolean>(false);
  
  const handleCheckboxChange = () => {
    setIsChecked(!isChecked);
  };
  
  return (
    <div className="checktext-container">
      <label className="checktext-label">
        <input
          type="checkbox"
          checked={isChecked}
          onChange={handleCheckboxChange}
          className="checktext-input"
        />
        <span className={`checktext-text ${isChecked ? 'strikethrough' : ''}`}>
          Tarefa: Criar componente CheckText
        </span>
      </label>
    </div>
  );
};

export default CheckText;