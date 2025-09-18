import React from 'react';
import { Card, Button } from 'antd';
import './index.css';

const UserCard = ({ user, onEdit }) => {
  const avatarUrl = `https://avatars.dicebear.com/v2/avataaars/${user.username}.svg?options[mood][]=happy`;

  return (
    <Card
      className="user-card"
      cover={
        <img
          alt={user.name}
          src={avatarUrl}
          className="user-avatar"
        />
      }
    >
      <h4>{user.name}</h4>
      <p>{user.email}</p>
      <p>{user.phone}</p>
      <p>{user.company.name}</p>
      <Button type="primary" onClick={() => onEdit(user)}>
        Edit
      </Button>
    </Card>
  );
};

export default UserCard;
