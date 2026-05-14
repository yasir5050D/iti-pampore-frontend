import { useState } from 'react';

function LoginPage({ onLogin, onSwitchToRegister, errorMessage }) {
  const [credentials, setCredentials] = useState({ email: '', password: '', role: 'admin' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setCredentials((current) => ({ ...current, [name]: value }));
  };

  const handleRoleChange = (role) => {
    setCredentials((current) => ({ ...current, role }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    onLogin(credentials);
  };

  return (
    <main className="login-shell">
      <div className="login-card">
        <div className="login-brand">
          <p className="eyebrow">ITI Pampore</p>
          <h1>{credentials.role === 'admin' ? 'Admin Login' : 'User Login'}</h1>
          <p className="hero-copy">
            {credentials.role === 'admin'
              ? 'Sign in as administrator to manage the user directory.'
              : 'Sign in as a user to view your own profile.'}
          </p>
        </div>

        <div className="login-switch">
          <button
            type="button"
            className={`btn ${credentials.role === 'admin' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => handleRoleChange('admin')}
          >
            Admin
          </button>
          <button
            type="button"
            className={`btn ${credentials.role === 'user' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => handleRoleChange('user')}
          >
            User
          </button>
        </div>

        <form className="user-form" onSubmit={handleSubmit}>
          <label>
            Email
            <input name="email" type="email" value={credentials.email} onChange={handleChange} placeholder="you@example.com" />
          </label>
          <label>
            Password
            <input name="password" type="password" value={credentials.password} onChange={handleChange} placeholder="Enter your password" />
          </label>
          {errorMessage && <p className="form-error">{errorMessage}</p>}
          <button className="btn btn-primary" type="submit">Sign In</button>
        </form>

        {credentials.role === 'user' && (
          <div className="login-switch">
            <p className="switch-text">
              Don't have an account?{' '}
              <button className="btn-link" onClick={onSwitchToRegister}>
                Create Account
              </button>
            </p>
          </div>
        )}
      </div>
    </main>
  );
}

export default LoginPage;
