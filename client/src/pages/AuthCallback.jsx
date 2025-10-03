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
    
    if (!code) {
      navigate('/');
      return;
    }
    
    let isCancelled = false;
    
    const handleCallback = async () => {
      const redirectUri = `${window.location.origin}/auth/callback`;
      
      try {
        const response = await authAPI.googleCallback(code, redirectUri);
        if (!isCancelled && response.data) {
          console.log('Auth response:', response.data);
          console.log('Token:', response.data.access_token ? 'present' : 'missing');
          login(response.data.access_token, response.data.user);
          navigate('/dashboard');
        }
      } catch (error) {
        if (!isCancelled) {
          console.error('Callback error:', error);
          alert('Authentication failed. Please try again.');
          navigate('/');
        }
      }
    };
    
    handleCallback();
    
    return () => {
      isCancelled = true;
    };
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-lg">Authenticating...</div>
    </div>
  );
};

export default AuthCallback;
