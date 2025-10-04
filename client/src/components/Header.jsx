import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="bg-card shadow-lg border-b" style={{ borderColor: 'var(--color-border)' }}>
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <h1 className="font-serif text-2xl font-bold text-secondary">Stock Tracker</h1>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-3">
            {user?.profile_picture && (
              <img 
                src={user.profile_picture} 
                alt={user.name || 'Profile'} 
                className="w-8 h-8 rounded-full"
              />
            )}
            <span style={{ color: 'var(--color-text-muted)' }}>{user?.email}</span>
          </div>
          <button onClick={handleLogout} className="btn btn-outline">
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
