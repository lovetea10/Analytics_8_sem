import { useState } from 'react';
import ColorButton from './ColorButton';
import ColorBox from './ColorBox';

function App() {
  const [color, setColor] = useState('red');

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h2>Выбери цвет</h2>
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <ColorButton color="red" currentColor={color} onSelect={setColor} />
        <ColorButton color="green" currentColor={color} onSelect={setColor} />
        <ColorButton color="blue" currentColor={color} onSelect={setColor} />
      </div>
      <ColorBox color={color} />
    </div>
  );
}

export default App;
