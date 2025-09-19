import '../App.css';

export const Profile = ({ userData }) => {
  if (!userData) return null;
  return (
    <div className="profile-area">
      <img
        src={userData?.avatar_url}
        alt="Avatar"
        width="120"
        className="profile-photo"
      />
      <h3 style={{ margin: '0.5rem 0', fontSize: '1.4rem', color: '#333' }}>
        {userData?.name || 'Nome não disponível'}
      </h3>
      <p style={{ margin: '0.3rem 0', color: '#555' }}>{userData?.bio}</p>
      <p style={{ margin: '0.3rem 0', color: '#555' }}>
        <strong>📍 Localização:</strong> {userData?.location || 'Não informado'}
      </p>
      <p style={{ margin: '0.3rem 0', color: '#555' }}>
        <strong>📦 Repositórios públicos:</strong> {userData?.public_repos}
      </p>
    </div>
  );
};
