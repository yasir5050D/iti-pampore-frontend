import { useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import UserForm from './components/UserForm.jsx';
import UserTable from './components/UserTable.jsx';
import LoginPage from './components/LoginPage.jsx';
import RegisterPage from './components/RegisterPage.jsx';
import UserProfile from './components/UserProfile.jsx';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';

function App() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [statusMessage, setStatusMessage] = useState('');
  const [token, setToken] = useState(localStorage.getItem('sessionToken') || '');
  const [sessionRole, setSessionRole] = useState(localStorage.getItem('sessionRole') || '');
  const [sessionEmail, setSessionEmail] = useState(localStorage.getItem('sessionEmail') || '');
  const [profile, setProfile] = useState(null);
  const [loginError, setLoginError] = useState('');
  const [registerError, setRegisterError] = useState('');
  const [showRegister, setShowRegister] = useState(false);

  useEffect(() => {
    if (token && sessionRole === 'admin') {
      fetchUsers();
    }
    if (token && sessionRole === 'user') {
      fetchProfile();
    }
  }, [token, sessionRole]);

  const getHeaders = () => ({
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  });

  const fetchUsers = async () => {
    try {
      const response = await fetch(`${API_BASE}/users`, { headers: getHeaders() });
      if (!response.ok) {
        throw new Error('Failed to load users');
      }
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      setStatusMessage('Unable to load users. Check backend connection and login status.');
    }
  };

  const fetchProfile = async () => {
    try {
      const response = await fetch(`${API_BASE}/users/me`, { headers: getHeaders() });
      if (!response.ok) {
        throw new Error('Failed to load profile');
      }
      const data = await response.json();
      setProfile(data);
    } catch (error) {
      setStatusMessage('Unable to load profile. Please login again if the session expired.');
    }
  };

  const saveUser = async (user) => {
    const url = user._id ? `${API_BASE}/users/${user._id}` : `${API_BASE}/users`;
    const method = user._id ? 'PUT' : 'POST';

    const response = await fetch(url, {
      method,
      headers: getHeaders(),
      body: JSON.stringify(user),
    });

    if (!response.ok) {
      const errorBody = await response.json();
      throw new Error(errorBody.message || 'Unable to save user');
    }

    const saved = await response.json();
    Swal.fire({
      icon: 'success',
      title: user._id ? 'User Updated!' : 'User Added!',
      text: user._id ? 'User details have been updated successfully.' : 'New user has been added successfully.',
      timer: 2000,
      showConfirmButton: false
    });
    setSelectedUser(null);
    fetchUsers();
    return saved;
  };

  const removeUser = async (id) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: 'This action cannot be undone!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Yes, delete it!'
    });

    if (result.isConfirmed) {
      const response = await fetch(`${API_BASE}/users/${id}`, {
        method: 'DELETE',
        headers: getHeaders(),
      });
      if (response.ok) {
        Swal.fire({
          icon: 'success',
          title: 'Deleted!',
          text: 'User has been removed successfully.',
          timer: 2000,
          showConfirmButton: false
        });
        fetchUsers();
      }
    }
  };

  const handleEdit = (user) => {
    setSelectedUser(user);
    setStatusMessage('Editing user. Save or cancel to continue.');
  };

  const handleCancel = () => {
    setSelectedUser(null);
    setStatusMessage('');
  };

  const handleLogin = async ({ email, password, role }) => {
    setLoginError('');
    try {
      const response = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, role }),
      });

      if (!response.ok) {
        const body = await response.json();
        throw new Error(body.message || 'Login failed');
      }

      const data = await response.json();
      localStorage.setItem('sessionToken', data.token);
      localStorage.setItem('sessionRole', role);
      localStorage.setItem('sessionEmail', data.email);
      setToken(data.token);
      setSessionRole(role);
      setSessionEmail(data.email);
      setStatusMessage('Signed in successfully.');

      if (role === 'user') {
        setProfile({ name: data.name, email: data.email, role: 'User' });
      }

      Swal.fire({
        icon: 'success',
        title: 'Welcome!',
        text: `Successfully signed in as ${role === 'admin' ? 'Administrator' : 'User'}.`,
        timer: 2000,
        showConfirmButton: false
      });
    } catch (error) {
      setLoginError(error.message);
      Swal.fire({
        icon: 'error',
        title: 'Login Failed',
        text: error.message
      });
    }
  };

  const handleRegister = async ({ name, email, password }) => {
    setRegisterError('');
    try {
      const response = await fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });

      if (!response.ok) {
        const body = await response.json();
        throw new Error(body.message || 'Registration failed');
      }

      const data = await response.json();
      localStorage.setItem('sessionToken', data.token);
      localStorage.setItem('sessionRole', 'user');
      localStorage.setItem('sessionEmail', data.email);
      setToken(data.token);
      setSessionRole('user');
      setSessionEmail(data.email);
      setProfile({ name: data.name, email: data.email, role: 'User' });
      setStatusMessage('Account created successfully. Welcome!');

      Swal.fire({
        icon: 'success',
        title: 'Account Created!',
        text: 'Welcome to ITI Pampore! You are now signed in.',
        timer: 3000,
        showConfirmButton: false
      });
    } catch (error) {
      setRegisterError(error.message);
      Swal.fire({
        icon: 'error',
        title: 'Registration Failed',
        text: error.message
      });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('sessionToken');
    localStorage.removeItem('sessionRole');
    localStorage.removeItem('sessionEmail');
    setToken('');
    setSessionRole('');
    setSessionEmail('');
    setProfile(null);
    setUsers([]);
    setSelectedUser(null);
    setStatusMessage('Logged out successfully.');

    Swal.fire({
      icon: 'info',
      title: 'Logged Out',
      text: 'You have been successfully logged out.',
      timer: 2000,
      showConfirmButton: false
    });
  };

  const handleSwitchToRegister = () => {
    setShowRegister(true);
    setLoginError('');
  };

  const handleSwitchToLogin = () => {
    setShowRegister(false);
    setRegisterError('');
  };

  if (!token) {
    if (showRegister) {
      return <RegisterPage onRegister={handleRegister} onSwitchToLogin={handleSwitchToLogin} errorMessage={registerError} />;
    }
    return <LoginPage onLogin={handleLogin} onSwitchToRegister={handleSwitchToRegister} errorMessage={loginError} />;
  }

  if (sessionRole === 'user') {
    return <UserProfile profile={profile} onLogout={handleLogout} />;
  }

  return (
    <main className="app-shell">
      <section className="hero-panel">
        <div>
          <p className="eyebrow">ITI Pampore</p>
          <h1>Admin Dashboard</h1>
          <p className="hero-copy">
            Manage student and staff profiles with a secure admin login. Add, edit, and delete users after signing in.
          </p>
          <div className="hero-actions">
            <span className="status-chip">Signed in as {sessionEmail}</span>
            <button className="btn btn-secondary" onClick={handleLogout} type="button">
              Logout
            </button>
          </div>
          {statusMessage && <div className="status-chip">{statusMessage}</div>}
        </div>
      </section>

      <section className="content-grid">
        <div className="card card-form">
          <UserForm onSave={saveUser} user={selectedUser} onCancel={handleCancel} />
        </div>
        <div className="card card-table">
          <UserTable users={users} onEdit={handleEdit} onDelete={removeUser} />
        </div>
      </section>
    </main>
  );
}

export default App;
