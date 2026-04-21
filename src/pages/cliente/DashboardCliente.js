import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function DashboardCliente() {
  const navigate = useNavigate();
  const [nombre, setNombre] = useState('Cliente');

  useEffect(() => {
    const u = localStorage.getItem('usuario');
    if (u) {
      const usuario = JSON.parse(u);
      if (usuario.rol !== 'cliente') {
        if (usuario.rol === 'admin') navigate('/admin/dashboard');
        else if (usuario.rol === 'barbero') navigate('/barbero/dashboard');
      }
      setNombre(usuario.nombre);
    }
  }, [navigate]);

  const cerrarSesion = () => {
    localStorage.removeItem('usuario');
    navigate('/');
  };

  const tarjetas = [
    { icon: '📅', titulo: 'Reservar Turno', desc: 'Agenda tu proxima visita', ruta: '/cliente/reservar' },
    { icon: '🗓', titulo: 'Mis Turnos', desc: 'Ver y gestionar tus reservas', ruta: '/cliente/mis-turnos' },
  ];

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.titulo}>Bienvenido, {nombre}</h1>
          <p style={styles.sub}>Panel de Cliente</p>
        </div>
        <button style={styles.btnSalir} onClick={cerrarSesion}>Cerrar Sesion</button>
      </div>
      <div style={styles.grid}>
        {tarjetas.map((t, i) => (
          <div key={i} style={styles.card} onClick={() => navigate(t.ruta)}>
            <div style={styles.icon}>{t.icon}</div>
            <h3 style={styles.cardTitulo}>{t.titulo}</h3>
            <p style={styles.cardDesc}>{t.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: { minHeight: '100vh', background: '#121212', padding: '40px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '50px' },
  titulo: { color: '#C9A227', fontSize: '32px', fontWeight: '700' },
  sub: { color: '#888', fontSize: '14px', marginTop: '4px' },
  btnSalir: {
    background: 'transparent', color: '#C9A227', border: '2px solid #C9A227',
    padding: '10px 24px', borderRadius: '30px', cursor: 'pointer',
    fontFamily: 'Poppins, sans-serif', fontSize: '14px', fontWeight: '600',
  },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '30px', maxWidth: '800px' },
  card: {
    background: '#1e1e1e', borderRadius: '20px', padding: '40px 30px',
    border: '1px solid #2a2a2a', cursor: 'pointer', textAlign: 'center',
  },
  icon: { fontSize: '50px', marginBottom: '20px' },
  cardTitulo: { color: '#C9A227', fontSize: '20px', fontWeight: '600', marginBottom: '10px' },
  cardDesc: { color: '#888', fontSize: '14px' },
};