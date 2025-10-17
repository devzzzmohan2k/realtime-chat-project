import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth, provider } from '../firebase';

const AuthContext = createContext(null);
export function useAuth(){ return useContext(AuthContext); }

export function AuthProvider({ children }){
  const [user, setUser] = useState(null);
  useEffect(()=>{
    const unsub = onAuthStateChanged(auth, u => setUser(u));
    return () => unsub();
  },[]);

  const loginWithGoogle = () => signInWithPopup(auth, provider);
  const loginWithEmail = (email,password) => signInWithEmailAndPassword(auth,email,password);
  const registerWithEmail = (email,password) => createUserWithEmailAndPassword(auth,email,password);
  const logout = () => signOut(auth);

  return (
    <AuthContext.Provider value={{ user, loginWithGoogle, loginWithEmail, registerWithEmail, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
