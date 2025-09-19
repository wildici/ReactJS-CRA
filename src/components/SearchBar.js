import '../App.css';

export const SearchBar = ({ username, setUsername, onSearch }) => {
  const handleMouseOver = (e) => {
    e.currentTarget.style.background = 'rgb(220, 70, 0)';
  };

  const handleMouseOut = (e) => {
    e.currentTarget.style.background = 'rgba(255, 88, 0)';
  };

  const handleFocus = (e) => {
    e.currentTarget.style.background = 'rgb(220, 70, 0)';
  };

  const handleBlur = (e) => {
    e.currentTarget.style.background = 'rgba(255, 88, 0)';
  };

  return (
    <div className="search-area">
      <input
        type="text"
        placeholder="Digite o nome de usuário"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className="input"
        onKeyDown={(e) => {
          if (e.key === 'Enter') onSearch();
        }}
      />
      <button
        type="button"
        className="btn"
        onClick={onSearch}
        onMouseOver={handleMouseOver}
        onMouseOut={handleMouseOut}
        onFocus={handleFocus}
        onBlur={handleBlur}
      >
        Buscar
      </button>
    </div>
  );
};
