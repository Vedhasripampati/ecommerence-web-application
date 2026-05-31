import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/auth/register', form);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <h2>Register</h2>
        {error && <p style={styles.error}>{error}</p>}
        <input style={styles.input} placeholder="Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input style={styles.input} placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input style={styles.input} placeholder="Password" type="password"
          onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <button style={styles.btn} onClick={handleSubmit}>Register</button>
        <p>Already have account? <Link to="/login">Login</Link></p>
      </div>
    </div>
  );
}

const styles = {
  container: { display:'flex', justifyContent:'center', alignItems:'center', minHeight:'80vh' },
  box: { background:'#fff', padding:'32px', borderRadius:'10px', width:'320px',
         boxShadow:'0 4px 20px rgba(0,0,0,0.1)', display:'flex', flexDirection:'column', gap:'12px' },
  input: { padding:'10px', border:'1px solid #ddd', borderRadius:'6px', fontSize:'14px' },
  btn: { background:'#1a1a2e', color:'#fff', border:'none', padding:'12px',
         borderRadius:'6px', cursor:'pointer', fontWeight:'bold' },
  error: { color:'red', fontSize:'13px' }
};