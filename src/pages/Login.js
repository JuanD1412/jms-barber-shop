import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!email || !password) {
      alert('Ingresa tu correo y contrasena');
      return;
    }

    // Verificar usuarios registrados
    const usuarios = JSON.parse(localStorage.getItem('usuarios') || '[]');
    const usuarioEncontrado = usuarios.find(u => u.email === email && u.password === password);

    if (usuarioEncontrado) {
      localStorage.setItem('usuario', JSON.stringify(usuarioEncontrado));
      if (usuarioEncontrado.rol === 'admin') navigate('/admin/dashboard');
      else if (usuarioEncontrado.rol === 'barbero') navigate('/barbero/dashboard');
      else navigate('/cliente/dashboard');
      return;
    }

    // Cuentas demo
    if (email === 'admin@jms.com' && password === 'admin123') {
      const u = { nombre: 'Administrador', email, rol: 'admin' };
      localStorage.setItem('usuario', JSON.stringify(u));
      navigate('/admin/dashboard');
    } else if (email === 'cliente@jms.com' && password === 'cliente123') {
      const u = { nombre: 'Cliente Demo', email, rol: 'cliente' };
      localStorage.setItem('usuario', JSON.stringify(u));
      navigate('/cliente/dashboard');
    } else {
      alert('Correo o contrasena incorrectos');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.logo}>✂</div>
        <h2 style={styles.title}>JMS Barber Shop</h2>
        <p style={styles.sub}>Inicia sesion para continuar</p>
        <input
          style={styles.input}
          type="email"
          placeholder="Correo electronico"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <input
          style={styles.input}
          type="password"
          placeholder="Contrasena"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        <p style={styles.forgot}>Olvidaste tu contrasena?</p>
        <button style={styles.btn} onClick={handleLogin}>Ingresar</button>
        <p style={styles.register}>
          No tienes cuenta?{' '}
          <span style={styles.link} onClick={() => navigate('/register')}>Registrate</span>
        </p>
        <div style={styles.hint}>
          <p style={styles.hintTitle}>Cuentas demo:</p>
          <p style={styles.hintItem}>admin@jms.com / admin123</p>
          <p style={styles.hintItem}>cliente@jms.com / cliente123</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    background: '#121212',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    background: '#1e1e1e',
    borderRadius: '20px',
    padding: '50px 40px',
    width: '420px',
    boxShadow: '0 8px 40px rgba(0,0,0,0.6)',
    border: '1px solid #2a2a2a',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  logo: { fontSize: '50px', marginBottom: '10px' },
  title: { color: '#C9A227', fontSize: '24px', fontWeight: '700', marginBottom: '6px' },
  sub: { color: '#888', fontSize: '14px', marginBottom: '30px' },
  input: {
    width: '100%',
    padding: '14px 16px',
    borderRadius: '10px',
    border: '1px solid #333',
    background: '#2a2a2a',
    color: '#fff',
    fontSize: '14px',
    marginBottom: '16px',
    fontFamily: 'Poppins, sans-serif',
    outline: 'none',
  },
  forgot: { color: '#C9A227', fontSize: '13px', alignSelf: 'flex-end', cursor: 'pointer', marginBottom: '20px' },
  btn: {
    width: '100%',
    padding: '14px',
    background: '#C9A227',
    color: '#121212',
    border: 'none',
    borderRadius: '10px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    fontFamily: 'Poppins, sans-serif',
    marginBottom: '20px',
  },
  register: { color: '#888', fontSize: '14px' },
  link: { color: '#C9A227', cursor: 'pointer', fontWeight: '600' },
  hint: { marginTop: '20px', textAlign: 'center', background: '#2a2a2a', padding: '16px', borderRadius: '10px', width: '100%' },
  hintTitle: { color: '#C9A227', fontSize: '12px', fontWeight: '600', marginBottom: '6px' },
  hintItem: { color: '#666', fontSize: '12px', marginBottom: '4px' },
};