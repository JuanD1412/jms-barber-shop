import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const coloresBarberos = ["#C9A227", "#4caf50", "#2196f3", "#e91e63", "#9c27b0", "#ff5722"];

export default function CalendarioAdmin() {
  const navigate = useNavigate();
  const [turnoSeleccionado, setTurnoSeleccionado] = useState(null);
  const [diaSeleccionado, setDiaSeleccionado] = useState(null);
  const [mesActual, setMesActual] = useState(new Date().getMonth());
  const [anio, setAnio] = useState(new Date().getFullYear());
  const [barberos, setBarberos] = useState([]);
  const [reservas, setReservas] = useState([]);

  const meses = ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
  const dias = ["Dom","Lun","Mar","Mie","Jue","Vie","Sab"];

  useEffect(() => {
    const b = JSON.parse(localStorage.getItem("barberos") || "[]");
    setBarberos(b);
    const r = JSON.parse(localStorage.getItem("reservas") || "[]");
    setReservas(r);
  }, []);

  const mesAnterior = () => {
    if (mesActual === 0) { setMesActual(11); setAnio(anio - 1); }
    else setMesActual(mesActual - 1);
  };

  const mesSiguiente = () => {
    if (mesActual === 11) { setMesActual(0); setAnio(anio + 1); }
    else setMesActual(mesActual + 1);
  };

  const getColorBarbero = (nombre) => {
    const idx = barberos.findIndex(b => b.nombre === nombre);
    return coloresBarberos[idx % coloresBarberos.length] || "#C9A227";
  };

  const getTurnosDia = (dia) => {
    const fechaStr = `${anio}-${String(mesActual + 1).padStart(2, '0')}-${String(dia).padStart(2, '0')}`;
    return reservas.filter(r => r.fecha === fechaStr);
  };

  const cancelarTurno = () => {
    if (!turnoSeleccionado) return;
    if (window.confirm("Seguro que deseas cancelar este turno?")) {
      const nuevas = reservas.filter(r => r.id !== turnoSeleccionado.id);
      setReservas(nuevas);
      localStorage.setItem("reservas", JSON.stringify(nuevas));
      setTurnoSeleccionado(null);
      alert("Turno cancelado");
    }
  };

  const primerDiaMes = new Date(anio, mesActual, 1).getDay();
  const diasEnMes = new Date(anio, mesActual + 1, 0).getDate();

  return (
    <div style={styles.container}>
      {turnoSeleccionado && (
        <div style={styles.modalOverlay} onClick={() => setTurnoSeleccionado(null)}>
          <div style={styles.modal} onClick={e => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <h2 style={styles.modalTitulo}>Detalle del Turno</h2>
              <button style={styles.btnCerrar} onClick={() => setTurnoSeleccionado(null)}>✕</button>
            </div>
            <div style={styles.modalBody}>
              <div style={styles.modalFila}>
                <span style={styles.modalLabel}>👤 Cliente</span>
                <span style={styles.modalValor}>{turnoSeleccionado.cliente}</span>
              </div>
              <div style={styles.modalFila}>
                <span style={styles.modalLabel}>✂ Barbero</span>
                <span style={styles.modalValor}>{turnoSeleccionado.barbero}</span>
              </div>
              <div style={styles.modalFila}>
                <span style={styles.modalLabel}>💈 Servicio</span>
                <span style={styles.modalValor}>{turnoSeleccionado.servicio}</span>
              </div>
              <div style={styles.modalFila}>
                <span style={styles.modalLabel}>⏰ Hora</span>
                <span style={styles.modalValor}>{turnoSeleccionado.hora}</span>
              </div>
              <div style={styles.modalFila}>
                <span style={styles.modalLabel}>📅 Fecha</span>
                <span style={styles.modalValor}>{turnoSeleccionado.fecha}</span>
              </div>
              <div style={styles.modalFila}>
                <span style={styles.modalLabel}>📌 Estado</span>
                <span style={{ ...styles.modalValor, color: turnoSeleccionado.estado === "Confirmado" ? "#4caf50" : "#C9A227", fontWeight: "600" }}>
                  {turnoSeleccionado.estado}
                </span>
              </div>
            </div>
            <div style={styles.modalFooter}>
              <button style={styles.btnCancelarTurno} onClick={cancelarTurno}>Cancelar Turno</button>
              <button style={styles.btnCerrarModal} onClick={() => setTurnoSeleccionado(null)}>Cerrar</button>
            </div>
          </div>
        </div>
      )}

      <div style={styles.header}>
        <h1 style={styles.titulo}>Calendario de Turnos</h1>
        <button style={styles.btnVolver} onClick={() => navigate("/admin/dashboard")}>Volver</button>
      </div>

      {barberos.length > 0 && (
        <div style={styles.leyenda}>
          {barberos.map((b, i) => (
            <div key={i} style={styles.leyItem}>
              <div style={{ ...styles.leyDot, background: coloresBarberos[i % coloresBarberos.length] }} />
              <span style={styles.leyNombre}>{b.nombre}</span>
            </div>
          ))}
        </div>
      )}

      <div style={styles.navMes}>
        <button style={styles.btnNav} onClick={mesAnterior}>← Anterior</button>
        <h2 style={styles.mesLabel}>{meses[mesActual]} {anio}</h2>
        <button style={styles.btnNav} onClick={mesSiguiente}>Siguiente →</button>
      </div>

      <div style={styles.cal}>
        {dias.map(d => <div key={d} style={styles.diaHead}>{d}</div>)}

        {Array.from({ length: primerDiaMes }, (_, i) => (
          <div key={`empty-${i}`} style={{ ...styles.celda, opacity: 0.2 }} />
        ))}

        {Array.from({ length: diasEnMes }, (_, i) => {
          const num = i + 1;
          const turnosDia = getTurnosDia(num);
          return (
            <div key={num} style={styles.celda}>
              <span style={styles.numDia}>{num}</span>
              {turnosDia.map((t, j) => {
                const color = getColorBarbero(t.barbero);
                return (
                  <div
                    key={j}
                    style={{ ...styles.turno, background: color + "33", borderLeft: `3px solid ${color}`, cursor: "pointer" }}
                    onClick={() => { setTurnoSeleccionado(t); setDiaSeleccionado(num); }}
                  >
                    <span style={{ color, fontSize: "11px", fontWeight: "600" }}>{t.cliente}</span>
                    <span style={{ color: "#888", fontSize: "10px" }}>{t.hora}</span>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}

const styles = {
  container: { minHeight: "100vh", background: "#121212", padding: "40px" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" },
  titulo: { color: "#C9A227", fontSize: "32px", fontWeight: "700" },
  btnVolver: { background: "transparent", color: "#C9A227", border: "2px solid #C9A227", padding: "10px 24px", borderRadius: "30px", cursor: "pointer", fontFamily: "Poppins, sans-serif" },
  leyenda: { display: "flex", gap: "30px", marginBottom: "16px", flexWrap: "wrap" },
  leyItem: { display: "flex", alignItems: "center", gap: "8px" },
  leyDot: { width: "12px", height: "12px", borderRadius: "50%" },
  leyNombre: { color: "#888", fontSize: "13px" },
  navMes: { display: "flex", alignItems: "center", justifyContent: "center", gap: "30px", marginBottom: "20px" },
  btnNav: { background: "transparent", color: "#C9A227", border: "1px solid #C9A227", padding: "8px 20px", borderRadius: "20px", cursor: "pointer", fontFamily: "Poppins, sans-serif", fontSize: "14px" },
  mesLabel: { color: "#fff", fontSize: "20px", fontWeight: "600", minWidth: "200px", textAlign: "center" },
  cal: { display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "8px" },
  diaHead: { textAlign: "center", color: "#C9A227", fontWeight: "600", fontSize: "13px", padding: "10px 0", background: "#1e1e1e", borderRadius: "8px" },
  celda: { background: "#1e1e1e", borderRadius: "10px", padding: "10px", minHeight: "100px", border: "1px solid #2a2a2a", display: "flex", flexDirection: "column", gap: "4px" },
  numDia: { color: "#fff", fontSize: "14px", fontWeight: "600", marginBottom: "4px" },
  turno: { borderRadius: "4px", padding: "4px 6px", display: "flex", flexDirection: "column", gap: "2px" },
  modalOverlay: { position: "fixed", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(0,0,0,0.8)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 },
  modal: { background: "#1e1e1e", borderRadius: "20px", width: "460px", border: "1px solid #2a2a2a", overflow: "hidden" },
  modalHeader: { background: "#2a2a2a", padding: "20px 30px", display: "flex", justifyContent: "space-between", alignItems: "center" },
  modalTitulo: { color: "#C9A227", fontSize: "20px", fontWeight: "700" },
  btnCerrar: { background: "transparent", border: "none", color: "#888", fontSize: "20px", cursor: "pointer" },
  modalBody: { padding: "30px", display: "flex", flexDirection: "column", gap: "16px" },
  modalFila: { display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #2a2a2a", paddingBottom: "12px" },
  modalLabel: { color: "#888", fontSize: "14px" },
  modalValor: { color: "#fff", fontSize: "14px", fontWeight: "500" },
  modalFooter: { padding: "20px 30px", display: "flex", gap: "12px", background: "#1a1a1a" },
  btnCancelarTurno: { flex: 1, padding: "12px", background: "transparent", color: "#e53935", border: "1px solid #e53935", borderRadius: "10px", cursor: "pointer", fontFamily: "Poppins, sans-serif", fontWeight: "600" },
  btnCerrarModal: { flex: 1, padding: "12px", background: "#C9A227", color: "#121212", border: "none", borderRadius: "10px", cursor: "pointer", fontFamily: "Poppins, sans-serif", fontWeight: "600" },
};