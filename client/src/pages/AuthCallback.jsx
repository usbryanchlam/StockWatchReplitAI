import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';

const AuthCallback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { login } = useAuth();

  useEffect(() => {
    const code = searchParams.get('code');
    
    if (code) {
      const redirectUri = `${window.location.origin}/auth/callback`;
      
      authAPI.googleCallback(code, redirectUri)
        .then(response => {
          login(response.data.access_token, response.data.user);
          navigate('/dashboard');
        })
        .catch(error => {
          console.error('Callback error:', error);
          alert('Authentication failed. Please try again.');
          navigate('/');
        });
    } else {
      navigate('/');
    }
  }, [searchParams, login, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-lg">Authenticating...</div>
    </div>
  );
};

export default AuthCallback;
