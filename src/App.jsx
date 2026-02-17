import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login'; 
import Profile from './components/Profile';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        {/* логин */}
        <Route path="/login" element={<Login />} />
        
        {/* Страница профиля */}
        <Route path="/profile" element={<Profile />} />
        
        {/* Редирект с главной на логин по умолчанию */}
        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;