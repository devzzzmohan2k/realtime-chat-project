import React, { useEffect, useState } from 'react';
import { ref, onValue } from 'firebase/database';
import { db } from '../firebase';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function Conversations(){
  const [convs, setConvs] = useState([]);
  const { user } = useAuth();

  useEffect(()=>{
    if(!user) return;
    const convRef = ref(db, 'conversations');
    const unsub = onValue(convRef, snap => {
      const data = snap.val() || {};
      const arr = Object.keys(data).map(k => ({ id:k, ...data[k] }));
      setConvs(arr);
    });
    return () => unsub && unsub();
  },[user]);

  return (
    <div className="conversations">
      <h3>Conversations</h3>
      {convs.map(c=> (
        <Link key={c.id} to={`/chat/${c.id}`} className="conv-item">
          <div>{Object.keys(c.participants||{}).slice(0,3).join(', ')}</div>
          <div>{c.lastMessage || ''}</div>
        </Link>
      ))}
    </div>
  );
}
