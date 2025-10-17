import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Login(){
  const { loginWithGoogle, loginWithEmail, registerWithEmail } = useAuth();
  const [email,setEmail] = useState('');
  const [pw,setPw] = useState('');
  const nav = useNavigate();

  const handleGoogle = async () => { await loginWithGoogle(); nav('/conversations'); };
  const handleEmailLogin = async () => { await loginWithEmail(email,pw); nav('/conversations'); };
  const handleRegister = async ()=>{ await registerWithEmail(email,pw); nav('/conversations'); };

  return (
    <div className="login">
      <h2>Sign in</h2>
      <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" />
      <input type="password" value={pw} onChange={e=>setPw(e.target.value)} placeholder="Password" />
      <button onClick={handleEmailLogin}>Login</button>
      <button onClick={handleRegister}>Register</button>
      <button onClick={handleGoogle}>Sign in with Google</button>
    </div>
  );
}
