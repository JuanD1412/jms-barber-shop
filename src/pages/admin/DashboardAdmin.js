import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function DashboardAdmin() {
  const navigate = useNavigate();
  const [nombre, setNombre] = useState('Administrador');

  useEffect(() => {
    const u = localStorage.getItem('usuario');
    if (u) {
      const usuario = JSON.parse(u);
      if (usuario.rol !== 'admin') {
        if (usuario.rol === 'barbero') navigate('/barbero/dashboard');
        else navigate('/cliente/dashboard');
      }
      setNombre(usuario.nombre);
    }
  }, [navigate]);

  const cerrarSesion = () => {
    localStorage.removeItem('usuario');
    navigate('/');
  };

  const menu = [
    { icon: '👤', titulo: 'Gestionar Barberos', desc: 'Registrar, editar y eliminar barberos', ruta: '/admin/barberos' },
    { icon: '✂', titulo: 'Gestionar Servicios', desc: 'Administrar catalogo de servicios', ruta: '/admin/servicios' },
    { icon: '📅', titulo: 'Ver Calendario', desc: 'Vista mensual de todos los turnos', ruta: '/admin/calendario' },
  ];

  return (
    <div style={styles.container}>
      <div style={styles.sidebar}>
        <div style={styles.logoSide}>✂ JMS Admin</div>
        <div style={styles.userInfo}>
          <p style={styles.userName}>{nombre}</p>
          <p style={styles.userRol}>Administrador</p>
        </div>
        {menu.map((m, i) => (
          <div key={i} style={styles.menuItem} onClick={() => navigate(m.ruta)}>
            <span>{m.icon}</span>
            <span>{m.titulo}</span>
          </div>
        ))}
        <div style={{ ...styles.menuItem, marginTop: 'auto', color: '#e53935' }} onClick={cerrarSesion}>
          <span>🚪</span><span>Cerrar Sesion</span>
        </div>
      </div>

      <div style={styles.main}>
        <h1 style={styles.titulo}>Panel Administrativo</h1>
        <p style={styles.sub}>Bienvenido, {nombre}</p>

        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <span style={styles.statNum}>12</span>
            <span style={styles.statLabel}>Turnos hoy</span>
          </div>
          <div style={styles.statCard}>
            <span style={styles.statNum}>3</span>
            <span style={styles.statLabel}>Barberos activos</span>
          </div>
          <div style={styles.statCard}>
            <span style={styles.statNum}>8</span>
            <span style={styles.statLabel}>Servicios</span>
          </div>
          <div style={styles.statCard}>
            <span style={styles.statNum}>47</span>
            <span style={styles.statLabel}>Clientes este mes</span>
          </div>
        </div>

        <div style={styles.accesoGrid}>
          {menu.map((m, i) => (
            <div key={i} style={styles.accesoCard} onClick={() => navigate(m.ruta)}>
              <div style={styles.accesoIcon}>{m.icon}</div>
              <h3 style={styles.accesoTitulo}>{m.titulo}</h3>
              <p style={styles.accesoDesc}>{m.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { minHeight: '100vh', background: '#121212', display: 'flex' },
  sidebar: { width: '260px', background: '#1e1e1e', borderRight: '1px solid #2a2a2a', padding: '30px 20px', display: 'flex', flexDirection: 'column', gap: '10px' },
  logoSide: { color: '#C9A227', fontSize: '20px', fontWeight: '700', marginBottom: '10px', textAlign: 'center' },
  userInfo: { background: '#2a2a2a', borderRadius: '10px', padding: '12px', marginBottom: '20px', textAlign: 'center' },
  userName: { color: '#fff', fontSize: '14px', fontWeight: '600' },
  userRol: { color: '#C9A227', fontSize: '12px' },
  menuItem: { display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: '10px', cursor: 'pointer', color: '#888', fontSize: '14px' },
  main: { flex: 1, padding: '40px' },
  titulo: { color: '#C9A227', fontSize: '32px', fontWeight: '700', marginBottom: '8px' },
  sub: { color: '#888', fontSize: '16px', marginBottom: '40px' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '40px' },
  statCard: { background: '#1e1e1e', borderRadius: '16px', padding: '24px', border: '1px solid #2a2a2a', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' },
  statNum: { color: '#C9A227', fontSize: '36px', fontWeight: '700' },
  statLabel: { color: '#888', fontSize: '13px' },
  accesoGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' },
  accesoCard: { background: '#1e1e1e', borderRadius: '16px', padding: '30px', border: '1px solid #2a2a2a', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: '10px' },
  accesoIcon: { fontSize: '36px' },
  accesoTitulo: { color: '#C9A227', fontSize: '18px', fontWeight: '600' },
  accesoDesc: { color: '#888', fontSize: '13px' },
};