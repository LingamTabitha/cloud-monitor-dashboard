import React, { useState } from 'react';

const USERS = {
  admin: { password: 'admin123', role: 'Admin' },
  viewer: { password: 'view123', role: 'Viewer' },
};

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    const user = USERS[username];
    if (user && user.password === password) {
      onLogin({ username, role: user.role });
    } else {
      setError('Invalid credentials. Try admin/admin123 or viewer/view123');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <h2 style={styles.title}>☁️ Cloud Monitor Login</h2>
        <input style={styles.input} placeholder="Username" value={username}
          onChange={e => setUsername(e.target.value)} />
        <input style={styles.input} type="password" placeholder="Password" value={password}
          onChange={e => setPassword(e.target.value)} />
        {error && <p style={styles.error}>{error}</p>}
        <button style={styles.btn} onClick={handleLogin}>Login</button>
        <p style={styles.hint}>Admin: admin / admin123 | Viewer: viewer / view123</p>
      </div>
    </div>
  );
}

const styles = {
  container: { display:'flex', justifyContent:'center', alignItems:'center',
    height:'100vh', background:'#0f172a' },
  box: { background:'#1e293b', padding:'40px', borderRadius:'12px',
    display:'flex', flexDirection:'column', gap:'14px', width:'320px' },
  title: { color:'#38bdf8', textAlign:'center', marginBottom:'10px' },
  input: { padding:'10px 14px', borderRadius:'8px', border:'1px solid #334155',
    background:'#0f172a', color:'white', fontSize:'14px' },
  btn: { padding:'12px', background:'#0ea5e9', color:'white', border:'none',
    borderRadius:'8px', cursor:'pointer', fontWeight:'bold', fontSize:'15px' },
  error: { color:'#f87171', fontSize:'13px', textAlign:'center' },
  hint: { color:'#64748b', fontSize:'11px', textAlign:'center' },
};