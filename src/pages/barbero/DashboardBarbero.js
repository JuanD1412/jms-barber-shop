import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function DashboardBarbero() {
  const navigate = useNavigate();
  const [nombre, setNombre] = useState('Barbero');

  useEffect(() => {
    const u = localStorage.getItem('usuario');
    if (u) {
      const usuario = JSON.parse(u);
      if (usuario.rol !== 'barbero') {
        if (usuario.rol === 'admin') navigate('/admin/dashboard');
        else navigate('/cliente/dashboard');
      }
      setNombre(usuario.nombre);
    }
  }, [navigate]);

  const cerrarSesion = () => {
    localStorage.removeItem('usuario');
    navigate('/');
  };

  const tarjetas = [
    { icon: '📋', titulo: 'Mi Agenda', desc: 'Ver turnos del dia', ruta: '/barbero/agenda' },
    { icon: '✅', titulo: 'Confirmar Turnos', desc: 'Gestionar reservas pendientes', ruta: '/barbero/confirmar' },
  ];

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.titulo}>Bienvenido, {nombre}</h1>
          <p style={styles.sub}>Panel de Barbero</p>
        </div>
        <button style={styles.btnSalir} onClick={cerrarSesion}>Cerrar Sesion</button>
      </div>
      <div style={styles.stats}>
        <div style={styles.stat}><span style={styles.num}>5</span><span style={styles.statLabel}>Turnos hoy</span></div>
        <div style={styles.stat}><span style={styles.num}>3</span><span style={styles.statLabel}>Confirmados</span></div>
        <div style={styles.stat}><span style={styles.num}>2</span><span style={styles.statLabel}>Pendientes</span></div>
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
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' },
  titulo: { color: '#C9A227', fontSize: '32px', fontWeight: '700' },
  sub: { color: '#888', fontSize: '14px', marginTop: '4px' },
  btnSalir: { background: 'transparent', color: '#C9A227', border: '2px solid #C9A227', padding: '10px 24px', borderRadius: '30px', cursor: 'pointer', fontFamily: 'Poppins, sans-serif', fontSize: '14px', fontWeight: '600' },
  stats: { display: 'flex', gap: '30px', marginBottom: '50px' },
  stat: { background: '#1e1e1e', borderRadius: '16px', padding: '24px 40px', border: '1px solid #2a2a2a', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' },
  num: { color: '#C9A227', fontSize: '36px', fontWeight: '700' },
  statLabel: { color: '#888', fontSize: '14px' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '30px', maxWidth: '700px' },
  card: { background: '#1e1e1e', borderRadius: '20px', padding: '40px 30px', border: '1px solid #2a2a2a', cursor: 'pointer', textAlign: 'center' },
  icon: { fontSize: '50px', marginBottom: '20px' },
  cardTitulo: { color: '#C9A227', fontSize: '20px', fontWeight: '600', marginBottom: '10px' },
  cardDesc: { color: '#888', fontSize: '14px' },
};