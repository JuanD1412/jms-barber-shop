import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Register() {
  const navigate = useNavigate();
  const [rol, setRol] = useState('cliente');
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmar, setConfirmar] = useState('');
  const [especialidad, setEspecialidad] = useState('');
  const [horarioInicio, setHorarioInicio] = useState('');
  const [horarioFin, setHorarioFin] = useState('');
  const [codigoAdmin, setCodigoAdmin] = useState('');

  const handleRegistro = () => {
    if (!nombre || !email || !password) {
      alert('Completa todos los campos');
      return;
    }
    if (password !== confirmar) {
      alert('Las contrasenas no coinciden');
      return;
    }
    if (rol === 'admin' && codigoAdmin !== 'JMS2024') {
      alert('Codigo de administrador incorrecto');
      return;
    }
    localStorage.setItem('usuario', JSON.stringify({ nombre, email, rol }));
    if (rol === 'admin') navigate('/admin/dashboard');
    else if (rol === 'barbero') navigate('/barbero/dashboard');
    else navigate('/cliente/dashboard');
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.logo}>✂</div>
        <h2 style={styles.title}>Crear Cuenta</h2>
        <p style={styles.sub}>Completa tus datos para registrarte</p>

        <label style={styles.label}>Tipo de cuenta</label>
        <select style={styles.input} value={rol} onChange={e => setRol(e.target.value)}>
          <option value="cliente">Cliente</option>
          <option value="barbero">Barbero</option>
          <option value="admin">Administrador</option>
        </select>

        <label style={styles.label}>Nombre completo</label>
        <input style={styles.input} type="text" placeholder="Tu nombre" value={nombre} onChange={e => setNombre(e.target.value)} />

        <label style={styles.label}>Correo electronico</label>
        <input style={styles.input} type="email" placeholder="correo@ejemplo.com" value={email} onChange={e => setEmail(e.target.value)} />

        <label style={styles.label}>Contrasena</label>
        <input style={styles.input} type="password" placeholder="Contrasena" value={password} onChange={e => setPassword(e.target.value)} />

        <label style={styles.label}>Confirmar contrasena</label>
        <input style={styles.input} type="password" placeholder="Repite la contrasena" value={confirmar} onChange={e => setConfirmar(e.target.value)} />

        {rol === 'barbero' && (
          <>
            <label style={styles.label}>Especialidad</label>
            <input style={styles.input} type="text" placeholder="Ej: Cortes modernos" value={especialidad} onChange={e => setEspecialidad(e.target.value)} />
            <label style={styles.label}>Horario inicio</label>
            <input style={styles.input} type="time" value={horarioInicio} onChange={e => setHorarioInicio(e.target.value)} />
            <label style={styles.label}>Horario fin</label>
            <input style={styles.input} type="time" value={horarioFin} onChange={e => setHorarioFin(e.target.value)} />
          </>
        )}

        {rol === 'admin' && (
          <>
            <label style={styles.label}>Codigo de administrador</label>
            <input style={styles.input} type="password" placeholder="Codigo secreto" value={codigoAdmin} onChange={e => setCodigoAdmin(e.target.value)} />
            <p style={styles.hint}>Codigo demo: JMS2024</p>
          </>
        )}

        <button style={styles.btn} onClick={handleRegistro}>Crear Cuenta</button>
        <p style={styles.login}>
          Ya tienes cuenta?{' '}
          <span style={styles.link} onClick={() => navigate('/login')}>Inicia sesion</span>
        </p>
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
    padding: '40px 0',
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
  },
  logo: { fontSize: '50px', marginBottom: '10px', textAlign: 'center' },
  title: { color: '#C9A227', fontSize: '24px', fontWeight: '700', marginBottom: '6px', textAlign: 'center' },
  sub: { color: '#888', fontSize: '14px', marginBottom: '20px', textAlign: 'center' },
  label: { color: '#C9A227', fontSize: '12px', fontWeight: '600', marginBottom: '6px' },
  input: {
    width: '100%',
    padding: '12px 16px',
    borderRadius: '10px',
    border: '1px solid #333',
    background: '#2a2a2a',
    color: '#fff',
    fontSize: '14px',
    marginBottom: '14px',
    fontFamily: 'Poppins, sans-serif',
    outline: 'none',
  },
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
    marginTop: '10px',
  },
  login: { color: '#888', fontSize: '14px', textAlign: 'center' },
  link: { color: '#C9A227', cursor: 'pointer', fontWeight: '600' },
  hint: { color: '#555', fontSize: '12px', marginBottom: '10px' },
};