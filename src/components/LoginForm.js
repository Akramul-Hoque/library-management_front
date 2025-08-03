import React, { useState } from 'react';
import '../assets/styles/LoginForm.css';

const LoginForm = ({ onLogin }) => {
  const [credentials, setCredentials] = useState({
    contact: '',
    password: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!credentials.contact || !credentials.password) {
      setError('Please enter both contact and password');
      return;
    }
    
    // Clear any previous errors
    setError('');
    
    // Call the onLogin function passed from parent component
    onLogin(credentials);
  };

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="contact">Contact</label>
        <input
          type="text"
          id="contact"
          name="contact"
          value={credentials.contact}
          onChange={handleChange}
          placeholder="Enter your contact number"
          required
        />
      </div>
      
      <div className="form-group">
        <label htmlFor="password">Password</label>
        <input
          type="password"
          id="password"
          name="password"
          value={credentials.password}
          onChange={handleChange}
          placeholder="Enter your password"
          required
        />
      </div>
      
      {error && <div className="error-message">{error}</div>}
      
      <button type="submit" className="login-button">
        Sign In
      </button>
      
      <div className="form-footer">
        <a href="#forgot" className="forgot-password" onClick={(e) => { e.preventDefault(); alert('Password reset functionality would be implemented here'); }}>Forgot password?</a>
      </div>
    </form>
  );
};

export default LoginForm;
