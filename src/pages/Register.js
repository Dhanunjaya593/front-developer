import React, { useState } from 'react';
import { registerUser } from '../services/api';
import { useNavigate } from 'react-router-dom';

function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await registerUser({ email, password });
      alert('Registered successfully!');
      navigate('/login');
    } catch (err) {
      alert(err.response?.data?.msg || err.message);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
    <h2>Register</h2>
    <form onSubmit={handleSubmit}>
      <input 
        type="email" 
        placeholder="Email" 
        value={email} 
        onChange={e => setEmail(e.target.value)} 
      /><br/><br/>

      <input 
        type="password" 
        placeholder="Password" 
        value={password} 
        onChange={e => setPassword(e.target.value)} 
      /><br/><br/>

      <button type="submit">Register</button>
    </form>
  </div>
  );
}

export default Register;