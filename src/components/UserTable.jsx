function UserTable({ users, onEdit, onDelete }) {
  return (
    <div>
      <div className="table-header">
        <h2>User Directory</h2>
        <p>View and manage profiles. Click edit to update any user.</p>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan="5" className="empty-state">
                  No users yet. Add a user to get started.
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr key={user._id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>
                    <span className={`status-pill ${user.status.toLowerCase()}`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="action-buttons">
                    <button className="btn btn-small" onClick={() => onEdit(user)}>
                      Edit
                    </button>
                    <button className="btn btn-small btn-danger" onClick={() => onDelete(user._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default UserTable;
