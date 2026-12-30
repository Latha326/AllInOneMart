
import React, { useState } from 'react';

import {
  apiFormRequest,
  clearAuthData
} from '../services/api';

function Login({ onLogin, onRegister, onForgotPassword }) {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Handle input changes
  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError('');
  }

  // Handle login submission
  async function handleSubmit(event) {
    event.preventDefault();

    if (!formData.email.trim() || !formData.password.trim()) {
      setError('Please enter your email and password.');
      return;
    }

    const email = formData.email.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (formData.password.length < 8) {
      setError('Password must contain at least 8 characters.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Connect to FastAPI login API
      const result = await apiFormRequest(
        '/auth/login',
        {
          username: email,
          password: formData.password,
        }
      );

      // Validate backend response
      if (!result.access_token || !result.user) {
        throw new Error('Invalid login response from server.');
      }

      // Prepare customer information
      const customer = {
        id: result.user.id,
        fullName: result.user.full_name,
        email: result.user.email,
        mobile: result.user.mobile,
      };

      // Clear previous authentication data
      clearAuthData();

      // Store token based on Remember Me selection
      const storage = rememberMe
        ? localStorage
        : sessionStorage;

      storage.setItem('allinone-token', result.access_token);

      storage.setItem(
        'allinone-user',
        JSON.stringify(customer)
      );

      // Notify App.jsx about successful login
      if (onLogin) {
        onLogin(customer);
      }

      // Clear password from login form state
      setFormData({
        email: '',
        password: '',
      });

    } catch (err) {
      console.error('Login error:', err);

      let message =
        err.message || 'Login failed. Please try again.';

      if (err.status === 401) {
        message = 'Invalid email or password.';
      } else if (err.status === 403) {
        message = 'Access denied. Please try again.';
      } else if (!err.status) {
        message =
          'Unable to connect to the server. Please try again.';
      }

      setError(message);

    } finally {
      setLoading(false);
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
            required
          />

          <label>Password</label>

          <div className="password-input-wrapper">

            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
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
            <p className="login-error">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="login-submit-btn"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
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
