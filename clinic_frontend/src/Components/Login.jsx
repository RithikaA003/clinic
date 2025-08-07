import axios from 'axios';
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import '../App.css';

function Login({ setToken }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post('http://localhost:8000/api/token/', {
        username,
        password,
      });

      localStorage.setItem('token', res.data.access);
      setToken(res.data.access);

      localStorage.setItem('refreshToken', res.data.refresh);

      navigate('/doctors');
    } catch (err) {
      alert('Login failed. Check credentials.');
    }
  };

  return (
    <div className='login-container'>
      <h1>Welcome to Our Clinic</h1>
      <p>Your health, our priority.</p>

      <h2>Login</h2>
      <input
        placeholder="Username"
        value={username}
        onChange={e => setUsername(e.target.value)}
      />
      <input
        placeholder="Password"
        type="password"
        value={password}
        onChange={e => setPassword(e.target.value)}
      />
      <button onClick={handleLogin}>Login</button>
      <p>Don't have an account? <Link to="/register">Register here</Link></p>
    </div>
  );
}

export default Login;
