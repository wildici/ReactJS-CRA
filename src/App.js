import React from 'react';
import './App.css';
import { Profile } from './components/Profile';
import { SearchBar } from './components/SearchBar';

function App() {
  const [username, setUsername] = React.useState('');
  const [userData, setUserData] = React.useState(null);
  const [error, setError] = React.useState('');

  const handleSearch = async () => {
    if (!username) return;

    try {
      const response = await fetch(`https://api.github.com/users/${username}`);

      if (!response.ok) throw new Error('Usuário não encontrado');
      const data = await response.json();
      setUserData(data);
      setError('');
    } catch (err) {
      setUserData(null);
      if (err) {
        setError(err.message);
      } else {
        setError('Ocorreu um erro desconhecido');
      }
    }
  };

  return (
    <div className="app">
      <h2>🔍 Buscar usuário do Github</h2>
      <SearchBar
        username={username}
        setUsername={setUsername}
        onSearch={handleSearch}
      />
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <Profile userData={userData} />
    </div>
  );
}

export default App;
