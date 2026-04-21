import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <div style={styles.logo}>✂</div>
        <h1 style={styles.title}>JMS Barber Shop</h1>
        <p style={styles.subtitle}>Sistema de Gestion de Turnos</p>
        <p style={styles.desc}>Reserva tu turno de manera rapida, facil y elegante.</p>
        <div style={styles.botones}>
          <button style={styles.btnDorado} onClick={() => navigate('/login')}>
            Iniciar Sesion
          </button>
          <button style={styles.btnOutline} onClick={() => navigate('/register')}>
            Registrarse
          </button>
        </div>
        <div style={styles.stats}>
          <div style={styles.stat}>
            <span style={styles.statNum}>3</span>
            <span style={styles.statLabel}>Barberos</span>
          </div>
          <div style={styles.stat}>
            <span style={styles.statNum}>+500</span>
            <span style={styles.statLabel}>Clientes</span>
          </div>
          <div style={styles.stat}>
            <span style={styles.statNum}>8</span>
            <span style={styles.statLabel}>Servicios</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #121212 0%, #1a1a1a 50%, #0a0a0a 100%)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    textAlign: 'center',
    maxWidth: '600px',
    padding: '40px',
  },
  logo: {
    fontSize: '80px',
    marginBottom: '20px',
  },
  title: {
    fontSize: '52px',
    fontWeight: '700',
    color: '#C9A227',
    marginBottom: '10px',
    letterSpacing: '2px',
  },
  subtitle: {
    fontSize: '18px',
    color: '#aaaaaa',
    marginBottom: '16px',
    fontWeight: '300',
  },
  desc: {
    fontSize: '15px',
    color: '#888',
    marginBottom: '40px',
  },
  botones: {
    display: 'flex',
    gap: '20px',
    justifyContent: 'center',
    marginBottom: '60px',
  },
  btnDorado: {
    backgroundColor: '#C9A227',
    color: '#121212',
    border: 'none',
    padding: '14px 40px',
    borderRadius: '30px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    fontFamily: 'Poppins, sans-serif',
  },
  btnOutline: {
    backgroundColor: 'transparent',
    color: '#C9A227',
    border: '2px solid #C9A227',
    padding: '14px 40px',
    borderRadius: '30px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    fontFamily: 'Poppins, sans-serif',
  },
  stats: {
    display: 'flex',
    gap: '60px',
    justifyContent: 'center',
  },
  stat: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '4px',
  },
  statNum: {
    fontSize: '32px',
    fontWeight: '700',
    color: '#C9A227',
  },
  statLabel: {
    fontSize: '14px',
    color: '#aaa',
  },
};