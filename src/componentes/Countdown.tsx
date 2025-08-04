import React, { useState, useEffect } from 'react';

// O componente Countdown exatamente como você forneceu, sem estilização adicional
const Countdown: React.FC = () => {
  const [contador, setContador] = useState<number>(10);
  const [botaoDesativado, setBotaoDesativado] = useState<boolean>(false);

  // Efeito para registrar mensagens e desativar o botão quando o contador chega a zero
  useEffect(() => {
    console.log(`Contador atualizado para: ${contador}`);
    
    if (contador === 0) {
      console.log('Contador chegou a zero!');
      setBotaoDesativado(true);
    }
  }, [contador]);

  const diminuirContador = () => {
    // Diminui o contador, mas apenas se ele for maior que 0
    if (contador > 0) {
      setContador(contadorAnterior => contadorAnterior - 1);
    }
  };

  return (
    <div>
      <h2>Contagem Regressiva: {contador}</h2>
      <button 
        onClick={diminuirContador} 
        disabled={botaoDesativado}
      >
        Diminuir
      </button>
      {botaoDesativado && <p>Contagem regressiva concluída!</p>}
    </div>
  );
};

export default Countdown;
