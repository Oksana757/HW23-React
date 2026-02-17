import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Button, Typography, Card } from 'antd';
import { logout } from '../features/authSlice'; 

const { Title, Text } = Typography;

const Profile = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

 
  const handleLogout = () => {
    localStorage.removeItem('token');
    dispatch(logout()); 
    navigate('/login');
  };

  return (
    <Card>
      <Title level={2}>Profile</Title>
      <Text>Email: {user?.email}</Text>
      <Button onClick={handleLogout} danger>Logout</Button>
    </Card>
  );
};

export default Profile;