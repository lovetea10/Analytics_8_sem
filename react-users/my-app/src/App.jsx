import UserCard from './components/UserCard';

function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Список пользователей</h2>
      
      <UserCard 
        name="Иван Иванов" 
        job="Frontend-разработчик" 
        isOnline={true} 
      />
      
      <UserCard 
        name="Вероника Смирнова" 
        job="UI/UX Дизайнер" 
        isOnline={false} 
      />
      
      <UserCard 
        name="Александр Терешников" 
        job="Project Manager" 
        isOnline={true} 
      />
    </div>
  );
}

export default App;