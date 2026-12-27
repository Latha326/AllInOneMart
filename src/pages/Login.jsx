
import React, { useState } from 'react';

function Login({ onLogin, onRegister, onForgotPassword }) {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    setError('');
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!formData.email.trim() || !formData.password.trim()) {
      setError('Please enter your email and password.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(formData.email)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (formData.password.length < 8) {
      setError('Password must contain at least 8 characters.');
      return;
    }

    if (onLogin) {
      onLogin({
        email: formData.email.trim(),
        rememberMe
      });
    }
  }

  return (
    <section className="login-page">

      <div className="login-container">

        <h2>Welcome Back!</h2>

        <p>Login to your All-in-One Mart account.</p>

        <form onSubmit={handleSubmit}>

          <label>Email Address</label>

          <input
            type="email"
            name="email"
            placeholder="Enter your email address"
            value={formData.email}
            onChange={handleChange}
          />

          <label>Password</label>

          <div className="password-input-wrapper">

            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
            />

            <button
              type="button"
              className="show-password-btn"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>

          </div>

          <div className="login-options">

            <label className="remember-option">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(event) =>
                  setRememberMe(event.target.checked)
                }
              />
              Remember Me
            </label>

            <button
              type="button"
              className="forgot-password-btn"
              onClick={onForgotPassword}
            >
              Forgot Password?
            </button>

          </div>

          {error && (
            <p className="login-error">{error}</p>
          )}

          <button type="submit" className="login-submit-btn">
            Login
          </button>

        </form>

        <div className="register-link">
          Don't have an account?{' '}

          <button
            type="button"
            onClick={onRegister}
          >
            Register Now
          </button>

        </div>

      </div>

    </section>
  );
}

export default Login;
