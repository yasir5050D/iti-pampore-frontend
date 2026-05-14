import { useEffect, useState } from 'react';

const initialForm = {
  name: '',
  email: '',
  password: '',
  role: 'Student',
  status: 'Active',
};

function UserForm({ onSave, user, onCancel }) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({
        _id: user._id,
        name: user.name,
        email: user.email,
        password: '',
        role: user.role,
        status: user.status,
      });
    } else {
      setForm(initialForm);
    }
  }, [user]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!form.name || !form.email || (!user && !form.password)) {
      setError('Please fill in name, email, and password for a new user.');
      return;
    }

    try {
      setSubmitting(true);
      await onSave(form);
      setForm(initialForm);
    } catch (err) {
      setError(err.message || 'Unable to save user.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="form-header">
        <h2>{user ? 'Edit Profile' : 'Add New User'}</h2>
        <p className="form-subtitle">
          {user ? 'Update the user details below.' : 'Add a new student, teacher, or admin profile.'}
        </p>
      </div>
      <form onSubmit={handleSubmit} className="user-form">
        <label>
          Name
          <input name="name" value={form.name} onChange={handleChange} placeholder="Enter name" />
        </label>
        <label>
          Email
          <input name="email" value={form.email} onChange={handleChange} placeholder="Enter email" type="email" />
        </label>
        <label>
          Role
          <select name="role" value={form.role} onChange={handleChange}>
            <option>Student</option>
            <option>Teacher</option>
            <option>Admin</option>
          </select>
        </label>
        <label>
          Password
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            placeholder={user ? 'Leave empty to keep current password' : 'Create a secure password'}
          />
        </label>
        <label>
          Status
          <select name="status" value={form.status} onChange={handleChange}>
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </label>

        {error && <p className="form-error">{error}</p>}

        <div className="button-row">
          <button className="btn btn-primary" type="submit" disabled={submitting}>
            {user ? 'Save Changes' : 'Create User'}
          </button>
          {user && (
            <button className="btn btn-secondary" type="button" onClick={onCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default UserForm;
