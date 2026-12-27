
import React, { useState } from 'react';

function Register({ onRegister, onLogin }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: ''
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (Object.values(formData).some(value => !value.trim())) {
      setError('Please fill in all fields.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (!/^\d{10}$/.test(formData.mobile)) {
      setError('Enter a valid 10-digit mobile number.');
      return;
    }

    if (formData.password.length < 8) {
      setError('Password must contain at least 8 characters.');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (onRegister) {
      onRegister({
        fullName: formData.fullName,
        email: formData.email,
        mobile: formData.mobile
      });
    }
  };

  return (
    <section className="register-page">
      <div className="register-container">

        <h2>Create Your Account</h2>
        <p>Join All-in-One Mart and start shopping!</p>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
          />

          <input
            type="tel"
            name="mobile"
            placeholder="Mobile Number"
            value={formData.mobile}
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password (minimum 8 characters)"
            value={formData.password}
            onChange={handleChange}
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
          />

          {error && <p className="register-error">{error}</p>}

          <button type="submit">
            Create Account
          </button>

        </form>

        <p className="login-link">
          Already have an account?{' '}
          <button type="button" onClick={onLogin}>
            Login
          </button>
        </p>

      </div>
    </section>
  );
}

export default Register;
