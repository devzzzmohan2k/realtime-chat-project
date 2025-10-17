import React, { useEffect, useState, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { ref, push, onChildAdded, query, limitToLast, set } from 'firebase/database';
import { db } from '../firebase';
import { useAuth } from '../contexts/AuthContext';

export default function ChatRoom(){
  const { id } = useParams();
  const { user } = useAuth();
  const [messages, setMessages] = useState([]);
  const inputRef = useRef();

  useEffect(()=>{
    if(!id) return;
    const messagesRef = query(ref(db, `messages/${id}`), limitToLast(200));
    const unsubscribe = onChildAdded(messagesRef, snap => {
      setMessages(prev => [...prev, snap.val()]);
    });
    return () => unsubscribe && unsubscribe();
  },[id]);

  const sendMessage = async () => {
    const text = inputRef.current.value.trim();
    if(!text) return;
    const msgRef = push(ref(db, `messages/${id}`));
    const msg = {
      messageId: msgRef.key,
      senderId: user.uid,
      text,
      type: 'text',
      createdAt: Date.now(),
      readBy: { [user.uid]: true }
    };
    await msgRef.set(msg);
    await set(ref(db, `conversations/${id}/lastMessage`), text);
    inputRef.current.value = '';
  }

  return (
    <div className="chat-room">
      <div className="messages" style={{height: '60vh', overflow: 'auto'}}>
        {messages.map(m => (
          <div key={m.messageId} className={m.senderId === user.uid ? 'msg me' : 'msg'}>
            <div className="text">{m.text}</div>
            <div className="meta">{new Date(m.createdAt).toLocaleTimeString()}</div>
          </div>
        ))}
      </div>
      <div className="composer">
        <input ref={inputRef} placeholder="Type a message" />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}
