import React, { useEffect, useState } from 'react';
import { Row, Col, Spin } from 'antd';
import UserCard from './components/UserCard';
import EditUserModal from './components/EditUserModal';
import './App.css';

const App = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const data = await response.json();
        setUsers(data);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const handleEditClick = (user) => {
    setEditingUser(user);
    setIsModalVisible(true);
  };

  const handleModalCancel = () => {
    setIsModalVisible(false);
    setEditingUser(null);
  };

  const handleUserUpdate = (updatedUser) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === updatedUser.id ? updatedUser : u))
    );
    setIsModalVisible(false);
    setEditingUser(null);
  };

  return (
    <div className="app-container">
      {loading ? (
        <div className="spinner">
          <Spin size="large" />
        </div>
      ) : (
        <Row gutter={[16, 16]}>
          {users.map((user) => (
            <Col xs={24} sm={12} md={8} lg={6} key={user.id}>
              <UserCard user={user} onEdit={handleEditClick} />
            </Col>
          ))}
        </Row>
      )}
      {editingUser && (
        <EditUserModal
          visible={isModalVisible}
          userData={editingUser}
          onCancel={handleModalCancel}
          onSave={handleUserUpdate}
        />
      )}
    </div>
  );
};

export default App;
