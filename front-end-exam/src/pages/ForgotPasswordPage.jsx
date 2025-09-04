import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import db from '../data/db.json';
import '../styles/ForgotPasswordPage.css'; // We'll create this next
import Input from '../components/common/Input';
import Button from '../components/common/Button';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [emailError, setEmailError] = useState('');
  const navigate = useNavigate();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    if (e.target.value && !emailRegex.test(e.target.value)) {
      setEmailError('Invalid email format');
    } else {
      setEmailError('');
    }
    setMessage(''); // Clear any previous messages
  };

  const handleSend = () => {
    if (!emailRegex.test(email)) {
      setEmailError('Invalid email format');
      return;
    }

    const userExists = db.users.some(user => user.email === email);

    if (userExists) {
      setMessage('A password reset link has been sent to your email.');
    } else {
      setMessage('Email not found. Please try again.');
    }
  };

  return (
    <div className="forgot-password-page">
      <div className="forgot-password-card">
        <h1 className="title">Forgot Password</h1>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <Input
            type="email"
            id="email"
            value={email}
            onChange={handleEmailChange}
            placeholder="Enter your email"
          />
          {emailError && <p className="warning-message">{emailError}</p>}
        </div>
        
        <div className="forgot-password-actions">
          <Button onClick={handleSend} className="btn-send">Send</Button>
          <Button onClick={() => navigate('/')} className="btn-back">Back</Button>
        </div>
        
        {message && <p className="status-message">{message}</p>}
        <p className="copyright-text">Copyright &copy; 2025 Talisik Labs. All Rights Reserved.</p>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;