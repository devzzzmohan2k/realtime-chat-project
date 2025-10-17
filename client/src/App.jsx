import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Conversations from './components/Conversations';
import ChatRoom from './components/ChatRoom';
import { useAuth } from './contexts/AuthContext';

export default function App(){
  const { user } = useAuth();
  return (
    <Routes>
      <Route path="/login" element={<Login/>} />
      <Route path="/conversations" element={user ? <Conversations/> : <Navigate to="/login" />} />
      <Route path="/chat/:id" element={user ? <ChatRoom/> : <Navigate to="/login" />} />
      <Route path="/" element={<Navigate to={user?'/conversations':'/login'} />} />
    </Routes>
  );
}
