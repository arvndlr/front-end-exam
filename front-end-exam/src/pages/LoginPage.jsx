import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import db from "../data/db.json";
import "../styles/LoginPage.css";
import Input from "../components/common/Input";
import Button from "../components/common/Button";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginAttempts, setLoginAttempts] = useState(0);
  const [isLoginButtonDisabled, setIsLoginButtonDisabled] = useState(true);
  const navigate = useNavigate();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const maxAttempts = 3;

  useEffect(() => {
    setIsLoginButtonDisabled(password.length < 4);
  }, [password]);

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
    if (e.target.value && !emailRegex.test(e.target.value)) {
      setEmailError("Invalid email format");
    } else {
      setEmailError("");
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (loginAttempts >= maxAttempts) {
      setLoginError(
        `Maximum limit of invalid password attempts has been reached. Please try again later.`
      );
      return;
    }

    const user = db.users.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
      setLoginAttempts(0); // Reset attempts on successful login
      navigate("/dashboard");
    } else {
      setLoginAttempts((prev) => prev + 1);
      if (loginAttempts + 1 >= maxAttempts) {
        setLoginError(
          `Maximum limit of invalid password attempts has been reached. Please try again later.`
        );
      } else {
        setLoginError(`Incorrect email or password.`);
      }
    }
  };

  return (
    <div className="login-page">
      <h1 className="title">Exam track</h1>
      <div className="login-card">
        <form className="login-form" onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <Input
              type="text"
              id="email"
              value={email}
              onChange={handleEmailChange}
              placeholder="Enter your email"
            />
            {emailError && <p className="warning-message">{emailError}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <Input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
            />
          </div>

          <div className="login-actions">
            <Button
              type="submit"
              className="login-btn"
              disabled={isLoginButtonDisabled}
            >
              Login
            </Button>
            <a
              onClick={() => navigate("/forgot-password")}
              className="forgot-password-link"
            >
              Forgot Password?
            </a>
          </div>

          {loginError && (
            <p className="warning-message login-error">{loginError}</p>
          )}
        </form>
        <p className="copyright-text">
          Copyright &copy; 2025 Talisik Labs. All Rights Reserved.
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
