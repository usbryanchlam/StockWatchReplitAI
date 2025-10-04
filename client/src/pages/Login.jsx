import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';

const Login = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  const handleGoogleLogin = async () => {
    try {
      const redirectUri = `${window.location.origin}/auth/callback`;
      const response = await authAPI.getGoogleAuthUrl(redirectUri);
      window.location.href = response.data.auth_url;
    } catch (error) {
      console.error('Login error:', error);
      alert('Failed to initiate Google login. Please check your configuration.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="card max-w-md w-full text-center">
        <h1 className="font-serif text-4xl font-bold text-secondary mb-2">Stock Tracker</h1>
        <p className="mb-8" style={{ color: 'var(--color-text-muted)' }}>Monitor stocks, manage watchlists, and get price alerts</p>
        
        <button onClick={handleGoogleLogin} className="btn btn-primary w-full text-lg">
          Sign in with Google
        </button>
        
        <div className="mt-8 text-sm" style={{ color: 'var(--color-text-muted)' }}>
          <p>Track your favorite stocks and receive alerts when they hit your target prices</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
