import React, { useState } from 'react';
import LoginForm from '../components/LoginForm';
import { useNavigate } from 'react-router-dom';

const LoginPage = ({ onLogin }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (credentials) => {
  setLoading(true);
  setError('');

  try {
    const response = await fetch('http://localhost:8080/api/user/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      credentials: 'include',
      body: JSON.stringify({
        contact: credentials.contact,
        password: credentials.password
      })
    });

    const data = await response.json();

    if (response.ok) {
      // Login successful
      console.log('Login successful:', data);

      // Store token in localStorage if using JWT-based authentication
      if (data.token) {
        localStorage.setItem('authToken', data.token);
      }

      // Optional: pass user data to parent component
      if (onLogin) {
        onLogin(data);
      }

      // Redirect to dashboard or homepage
      navigate('/dashboard');

    } else {
      // Show server-side validation message
      setError(data.message || 'Login failed. Please check your credentials.');
    }

  } catch (error) {
    console.error('Login error:', error);
    setError('Unable to connect to the server. Please try again later.');
  } finally {
    setLoading(false);
  }
};


  return (
    <div className="login-page">
      <div className="login-container">
        <h1>Library Management System</h1>
        <p>Please sign in to access your library account</p>
        {error && <div className="error-message" style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>}
        <LoginForm onLogin={handleLogin} />
        {loading && <div style={{ marginTop: '1rem' }}>Logging in...</div>}
      </div>
    </div>
  );
};

export default LoginPage;
