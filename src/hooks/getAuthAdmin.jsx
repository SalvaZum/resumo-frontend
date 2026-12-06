import { onAuthStateChanged } from "firebase/auth";
import { useState, useEffect } from "react";

export function useAuthAdmin(auth, loginFn){
  const [user, setUser] = useState(undefined);
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");

  useEffect(() => onAuthStateChanged(auth, setUser), []);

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
      
    return { user, email, setEmail, pass, setPass, handleLogin };
}