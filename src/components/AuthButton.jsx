import React from 'react';
import { useAuth } from '../hooks/useAuth';

/**
 * Botón de Login/Logout
 */
const AuthButton = ({ style, className }) => {
  const { isAuthenticated, isLoading, login, logout, user } = useAuth();

  if (isLoading) {
    return (
      <button 
        style={{ ...defaultStyles.button, ...style }} 
        className={className}
        disabled
      >
        Cargando...
      </button>
    );
  }

  if (isAuthenticated) {
    return (
      <div style={defaultStyles.container}>
        <div style={defaultStyles.userInfo}>
          {user?.picture && (
            <img 
              src={user.picture} 
              alt={user.name} 
              style={defaultStyles.avatar}
            />
          )}
          <span style={defaultStyles.userName}>{user?.name}</span>
        </div>
        <button
          onClick={logout}
          style={{ ...defaultStyles.button, ...defaultStyles.logoutButton, ...style }}
          className={className}
        >
          Cerrar Sesión
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => login()}
      style={{ ...defaultStyles.button, ...defaultStyles.loginButton, ...style }}
      className={className}
    >
      Iniciar Sesión
    </button>
  );
};

const defaultStyles = {
  container: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
  },
  userInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  avatar: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    border: '2px solid #ddd',
  },
  userName: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#333',
  },
  button: {
    padding: '8px 16px',
    fontSize: '14px',
    fontWeight: '600',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
  loginButton: {
    backgroundColor: '#007bff',
    color: 'white',
  },
  logoutButton: {
    backgroundColor: '#6c757d',
    color: 'white',
  },
};

export default AuthButton;
