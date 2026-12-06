import { onAuthStateChanged } from "firebase/auth";
import { useState, useEffect } from "react";

export function useAuthAdmin(auth, loginFn){
  const [user, setUser] = useState(undefined);
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");

  useEffect(() => onAuthStateChanged(auth, setUser), []);

  const handlePass = (e)=>{
    setPass(e.target.value)
  }
  const handleEmail = (e)=>{
    setEmail(e.target.value)
  }

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await loginFn(email, pass);
      setEmail("");
      setPass("");
    } catch {
      alert("Credenciales inválidas");
    }
  };
      
    return { user, email, handleEmail, pass, handlePass, handleLogin };
} 