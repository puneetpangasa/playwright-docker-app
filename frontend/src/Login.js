import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const validatePassword = (password) => {
  const lengthCheck = password.length >= 8;
  const lowercaseCheck = /[a-z]/.test(password);
  const uppercaseCheck = /[A-Z]/.test(password);
  const numberCheck = /[0-9]/.test(password);
  return lengthCheck && lowercaseCheck && uppercaseCheck && numberCheck;
};
  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);
  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Username and password are required');
      return;
  }
   if (!validateEmail(email)) {
    setError('Please enter a valid email');
    return;
  }
  if (!validatePassword(password)) {
    setError('Password must be at least 8 characters and include uppercase, lowercase, and a number');
    return;
  }
    try {
      const response = await axios.post('http://localhost:3001/api/login', {
        email,
        password,
      });

      if (response.status === 200) {
        // You can store token or user info here if needed
        navigate('/dashboard');
      }
    } catch (err) {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="text"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            
            data-testid="email-input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            
            data-testid="password-input"
          />
        </div>

        <button type="submit" data-testid="login-button">Login</button>

        {error && (
          <p data-testid="error-message" className="error-message">
            {error}
          </p>
        )}
      </form>

      <p>
        Don't have an account? <Link to="/register">Register here</Link>
      </p>
    </div>
  );
};

export default Login;
