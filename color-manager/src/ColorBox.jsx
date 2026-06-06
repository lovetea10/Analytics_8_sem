function ColorBox({ color }) {
  const boxStyle = {
    width: '200px',
    height: '200px',
    backgroundColor: color,
    border: '2px solid #333',
    borderRadius: '8px',
    transition: 'background-color 0.3s ease',
  };

  return <div style={boxStyle} />;
}

export default ColorBox;