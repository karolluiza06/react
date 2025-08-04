interface GreetingProps {
  name?: string;
  age?: number;
}

function Greeting({ name = 'Karol', age}: GreetingProps) {
  const styles = {
    text: {
      fontSize: '24px',
      color: '#333',
      margin: '0',
      fontWeight: 'bold' as const,
    }
  };

  return (
    <div>
      <p style={styles.text}>Olá,meu nome é {name} e tenho {age} anos</p>
    </div>
  );
}

export default Greeting;