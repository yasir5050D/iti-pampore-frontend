import { useState } from 'react';

function RegisterPage({ onRegister, onSwitchToLogin, errorMessage }) {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    onRegister(formData);
  };

  return (
    <main className="login-shell">
      <div className="login-card">
        <div className="login-brand">
          <p className="eyebrow">ITI Pampore</p>
          <h1>Create Account</h1>
          <p className="hero-copy">Join ITI Pampore as a student. Create your account to get started.</p>
        </div>
        <form className="user-form" onSubmit={handleSubmit}>
          <label>
            Full Name
            <input name="name" value={formData.name} onChange={handleChange} placeholder="Enter your full name" />
          </label>
          <label>
            Email
            <input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="Enter your email" />
          </label>
          <label>
            Password
            <input name="password" type="password" value={formData.password} onChange={handleChange} placeholder="Create a secure password (min 6 chars)" />
          </label>
          {errorMessage && <p className="form-error">{errorMessage}</p>}
          <button className="btn btn-primary" type="submit">Create Account</button>
        </form>
        <div className="login-switch">
          <p className="switch-text">
            Already have an account?{' '}
            <button className="btn-link" onClick={onSwitchToLogin}>
              Sign In
            </button>
          </p>
        </div>
      </div>
    </main>
  );
}

export default RegisterPage;