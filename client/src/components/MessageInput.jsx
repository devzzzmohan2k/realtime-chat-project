import React, { useState } from 'react';
import { ref, set, push } from 'firebase/database';
import { db } from '../firebase';

export default function MessageInput({ conversationId, currentUser }){
  const [text,setText] = useState('');
  const handleTyping = (isTyping) => {
    set(ref(db, `typingStatus/${conversationId}/${currentUser.uid}`), isTyping);
  }
  const send = async ()=>{
    if(!text.trim()) return;
    const msgRef = push(ref(db, `messages/${conversationId}`));
    await msgRef.set({ messageId: msgRef.key, senderId: currentUser.uid, text, createdAt: Date.now() });
    setText('');
    handleTyping(false);
  }
  return (
    <div>
      <input value={text} onChange={e=>{ setText(e.target.value); handleTyping(true); }} onBlur={()=>handleTyping(false)} />
      <button onClick={send}>Send</button>
    </div>
  );
}
