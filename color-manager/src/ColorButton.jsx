function ColorButton({ color, currentColor, onSelect }) {
  const buttonStyle = {
    padding: '10px 20px',
    fontSize: '16px',
    cursor: 'pointer',
    border: '2px solid #333',
    borderRadius: '6px',
    backgroundColor: currentColor === color ? color : '#f0f0f0',
    color: currentColor === color ? '#fff' : '#000',
    fontWeight: currentColor === color ? 'bold' : 'normal',
  };

  return (
    <button style={buttonStyle} onClick={() => onSelect(color)}>
      {color.toUpperCase()}
    </button>
  );
}

export default ColorButton;