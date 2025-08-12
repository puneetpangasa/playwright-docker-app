import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Register() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);

  const validatePassword = (password) => {
    const lengthCheck = password.length >= 8;
    const lowercaseCheck = /[a-z]/.test(password);
    const uppercaseCheck = /[A-Z]/.test(password);
    const numberCheck = /[0-9]/.test(password);
    return lengthCheck && lowercaseCheck && uppercaseCheck && numberCheck;
  };

  const handleRegister = async () => {
    if (!username || !password || !confirmPassword) {
      setError('All fields are required');
      return;
    }

    if (!validateEmail(username)) {
      setError('Please enter a valid email');
      return;
    }

    if (!validatePassword(password)) {
      setError('Password must be at least 8 characters and include uppercase, lowercase, and a number');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    try {
      const res = await axios.post('http://localhost:3001/api/register', { username, password });
      if (res.data.success) {
        navigate('/login');
      } else {
        setError(res.data.message || 'Registration failed');
      }
    } catch (err) {
      setError('Registration failed');
    }
  };

  return (
    <div>
      <h2>Register</h2>
      <input
        data-testid="username-input"
        placeholder="Email"
        onChange={e => setUsername(e.target.value)}
      />
      <input
        data-testid="password-input"
        placeholder="Password"
        type="password"
        onChange={e => setPassword(e.target.value)}
      />
      <input
        data-testid="confirm-password-input"
        placeholder="Confirm Password"
        type="password"
        onChange={e => setConfirmPassword(e.target.value)}
      />
      <button data-testid="register-button" onClick={handleRegister}>Register</button>
      {error && <p data-testid="error-message" className="error-message">{error}</p>}
    </div>
  );
}

export default Register;
