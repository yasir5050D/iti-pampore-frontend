function UserProfile({ profile, onLogout }) {
  if (!profile) {
    return (
      <main className="app-shell">
        <section className="hero-panel">
          <p className="eyebrow">Loading profile...</p>
        </section>
      </main>
    );
  }

  return (
    <main className="app-shell">
      <section className="hero-panel">
        <div>
          <p className="eyebrow">ITI Pampore</p>
          <h1>Welcome, {profile.name}</h1>
          <p className="hero-copy">
            You are signed in as a {profile.role}. Your account information is shown below.
          </p>
          <button className="btn btn-secondary" onClick={onLogout} type="button">
            Logout
          </button>
        </div>
      </section>
      <section className="content-grid">
        <div className="card card-table">
          <div className="profile-card">
            <h2>Your Profile</h2>
            <p><strong>Name</strong></p>
            <p>{profile.name}</p>
            <p><strong>Email</strong></p>
            <p>{profile.email}</p>
            <p><strong>Role</strong></p>
            <p>{profile.role}</p>
            <p><strong>Status</strong></p>
            <p>{profile.status || 'Active'}</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default UserProfile;
