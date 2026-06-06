function UserCard({ name, job, isOnline }) {
  const circleStyle = {
    display: 'inline-block',
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    marginLeft: '8px',
    backgroundColor: isOnline ? 'green' : 'gray'
  };

  const cardStyle = {
    border: '1px solid #ccc',
    padding: '15px',
    marginBottom: '10px',
    borderRadius: '8px',
    width: '250px'
  };

  return (
    <div style={cardStyle}>
      <h3 style={{ margin: '0 0 10px 0', display: 'flex', alignItems: 'center' }}>
        {name} 
        <span style={circleStyle}></span>
      </h3>
      <p style={{ margin: 0, color: '#555' }}>Профессия: {job}</p>
    </div>
  );
}

export default UserCard;