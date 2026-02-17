import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginSuccess } from '../features/authSlice'; 
import { Card, Input, Button, Typography, Space, message } from 'antd';
const { Title } = Typography;

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = () => {
    
    if (!email || !password) {
      return message.error('Пожалуйста, заполни все поля!');
    }

    // 2. Имитация получения токена от сервера
    const mockToken = 'fake-jwt-token-123';
    const mockUser = { email: email, id: 1 };

 
    localStorage.setItem('token', mockToken);

    
    dispatch(loginSuccess({ user: mockUser, token: mockToken }));

   
    message.success('Вход выполнен успешно!');
    navigate('/profile');
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
      <Card style={{ width: 400, boxShadow: '0 8px 24px rgba(0,0,0,0.1)' }}>
     <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', width: '100%' }}>
          <Title level={2} style={{ textAlign: 'center', marginBottom: 0 }}>Login</Title>
          
          <Input 
            placeholder="Email" 
            size="large" 
            value={email}
            onChange={(e) => setEmail(e.target.value)} 
          />
          
          <Input.Password 
            placeholder="Password" 
            size="large" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          
          <Button type="primary" size="large" block onClick={handleLogin}>
            Sign In
          </Button>
          </div>
        
      </Card>
    </div>
  );
};

export default Login;