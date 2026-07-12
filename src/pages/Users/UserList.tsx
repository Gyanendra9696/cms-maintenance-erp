import { useState } from 'react';
import { CreateUserModal } from './CreateUserModal';
import { useUserData } from '../../hooks/useUserData';

export const UserList = () => {
  const { users, addUser, updateUser } = useUserData();
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState<any>(null);

  const handleSaveUser = (user: any) => {
    if (editingUser) {
        updateUser(editingUser.userId, user);
        alert('User Updated Successfully');
    } else {
        addUser(user);
        alert('User Created Successfully');
    }
    setEditingUser(null);
    setShowModal(false);
  };

  const handleEdit = (user: any) => {
      setEditingUser(user);
      setShowModal(true);
  };

  return (
    <div className="d-flex flex-column h-100">
      <div className="p-4 flex-shrink-0">
        <div className="d-flex justify-content-between mb-4">
          <h3>User Management</h3>
          <button className="btn btn-primary" onClick={() => { setEditingUser(null); setShowModal(true); }}>Create User</button>
        </div>
      </div>
      <div className="flex-grow-1 overflow-y-auto px-4 pb-4">
        <div className="card shadow-sm p-3">
          <input type="text" className="form-control mb-3" placeholder="Search users..." />
          <table className="table">
            <thead>
              <tr>
                <th>User ID</th>
                <th>Employee ID</th>
                <th>Full Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, index) => (
                <tr key={index}>
                  <td>{user.userId}</td>
                  <td>{user.empId}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td><span className="badge bg-info">{user.role}</span></td>
                  <td><span className={`badge ${user.status === 'Active' ? 'bg-success' : 'bg-warning'}`}>{user.status}</span></td>
                  <td>
                    <button className="btn btn-sm btn-outline-primary me-1" onClick={() => handleEdit(user)}>Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <CreateUserModal show={showModal} onClose={() => setShowModal(false)} onSave={handleSaveUser} initialData={editingUser} />
    </div>
  );
  };

