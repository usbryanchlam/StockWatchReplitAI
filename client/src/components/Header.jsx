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
      <div className="max-w-7xl mx-auto px-4 py-3 sm:py-4 flex justify-between items-center">
        <h1 className="font-serif text-xl sm:text-2xl font-bold text-secondary">Stock Tracker</h1>
        
        <div className="flex items-center gap-2 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-3">
            {user?.profile_picture && (
              <img 
                src={user.profile_picture} 
                alt={user.name || 'Profile'} 
                className="w-8 h-8 rounded-full"
              />
            )}
            <span className="hidden md:inline text-sm sm:text-base" style={{ color: 'var(--color-text-muted)' }}>{user?.email}</span>
          </div>
          <button onClick={handleLogout} className="btn btn-outline text-sm sm:text-base px-3 sm:px-4 py-1.5 sm:py-2">
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
