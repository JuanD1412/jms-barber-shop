import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function ReservarTurno() {
  const navigate = useNavigate();
  const [servicio, setServicio] = useState("");
  const [barbero, setBarbero] = useState("");
  const [fecha, setFecha] = useState("");
  const [hora, setHora] = useState("");
  const [barberos, setBarberos] = useState([]);
  const [reservas, setReservas] = useState([]);

  const horarios = ["09:00","10:00","11:00","12:00","14:00","15:00","16:00","17:00"];

  useEffect(() => {
    const b = localStorage.getItem("barberos");
    if (b) setBarberos(JSON.parse(b).filter(x => x.estado === "Activo"));
    const r = localStorage.getItem("reservas");
    if (r) setReservas(JSON.parse(r));
  }, []);

  const horaOcupada = (h) => {
    return reservas.some(r => r.barbero === barbero && r.fecha === fecha && r.hora === h);
  };

  const confirmarReserva = () => {
    if (!servicio || !barbero || !fecha || !hora) {
      alert("Completa todos los campos");
      return;
    }
    const usuario = JSON.parse(localStorage.getItem("usuario"));
    const nuevaReserva = {
      id: Date.now(),
      cliente: usuario ? usuario.nombre : "Cliente",
      barbero,
      servicio,
      fecha,
      hora,
      estado: "Pendiente"
    };
    const nuevasReservas = [...reservas, nuevaReserva];
    setReservas(nuevasReservas);
    localStorage.setItem("reservas", JSON.stringify(nuevasReservas));
    alert("Reserva confirmada!");
    navigate("/cliente/mis-turnos");
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.titulo}>Reservar Turno</h1>
        <button style={styles.btnVolver} onClick={() => navigate("/cliente/dashboard")}>Volver</button>
      </div>
      <div style={styles.form}>
        <div style={styles.grupo}>
          <label style={styles.label}>Servicio</label>
          <select style={styles.input} value={servicio} onChange={e => setServicio(e.target.value)}>
            <option value="">Selecciona un servicio</option>
            <option>Corte de cabello - $15.000</option>
            <option>Arreglo de barba - $10.000</option>
            <option>Corte + Barba - $22.000</option>
            <option>Afeitado clasico - $12.000</option>
          </select>
        </div>

        <div style={styles.grupo}>
          <label style={styles.label}>Barbero</label>
          <select style={styles.input} value={barbero} onChange={e => setBarbero(e.target.value)}>
            <option value="">Selecciona un barbero</option>
            {barberos.map(b => (
              <option key={b.id} value={b.nombre}>{b.nombre}</option>
            ))}
          </select>
        </div>

        <div style={styles.grupo}>
          <label style={styles.label}>Fecha</label>
          <input style={styles.input} type="date" value={fecha} onChange={e => setFecha(e.target.value)} />
        </div>

        <div style={styles.grupo}>
          <label style={styles.label}>Horario disponible</label>
          <div style={styles.horarios}>
            {horarios.map((h, i) => {
              const ocupado = barbero && fecha && horaOcupada(h);
              return (
                <button
                  key={i}
                  disabled={ocupado}
                  style={
                    ocupado ? styles.horaOcupada :
                    hora === h ? styles.horaActiva : styles.hora
                  }
                  onClick={() => !ocupado && setHora(h)}
                >
                  {h}
                  {ocupado && <span style={styles.tagOcupado}>No disponible</span>}
                </button>
              );
            })}
          </div>
          {barbero && fecha && (
            <p style={styles.hint}>Los horarios en rojo ya estan reservados para {barbero}</p>
          )}
        </div>

        <button style={styles.btnConfirmar} onClick={confirmarReserva}>
          Confirmar Reserva
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: { minHeight: "100vh", background: "#121212", padding: "40px" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "40px" },
  titulo: { color: "#C9A227", fontSize: "32px", fontWeight: "700" },
  btnVolver: { background: "transparent", color: "#C9A227", border: "2px solid #C9A227", padding: "10px 24px", borderRadius: "30px", cursor: "pointer", fontFamily: "Poppins, sans-serif" },
  form: { background: "#1e1e1e", borderRadius: "20px", padding: "40px", maxWidth: "700px", margin: "0 auto", border: "1px solid #2a2a2a" },
  grupo: { marginBottom: "24px" },
  label: { display: "block", color: "#C9A227", fontSize: "14px", fontWeight: "600", marginBottom: "8px" },
  input: { width: "100%", padding: "14px 16px", borderRadius: "10px", border: "1px solid #333", background: "#2a2a2a", color: "#fff", fontSize: "14px", fontFamily: "Poppins, sans-serif", outline: "none" },
  horarios: { display: "flex", flexWrap: "wrap", gap: "10px" },
  hora: { padding: "10px 20px", borderRadius: "20px", border: "1px solid #333", background: "#2a2a2a", color: "#fff", cursor: "pointer", fontFamily: "Poppins, sans-serif", display: "flex", flexDirection: "column", alignItems: "center", gap: "2px" },
  horaActiva: { padding: "10px 20px", borderRadius: "20px", border: "1px solid #C9A227", background: "#C9A227", color: "#121212", cursor: "pointer", fontFamily: "Poppins, sans-serif", fontWeight: "600" },
  horaOcupada: { padding: "10px 20px", borderRadius: "20px", border: "1px solid #e53935", background: "#e5393522", color: "#e53935", cursor: "not-allowed", fontFamily: "Poppins, sans-serif", display: "flex", flexDirection: "column", alignItems: "center", gap: "2px" },
  tagOcupado: { fontSize: "9px", color: "#e53935" },
  hint: { color: "#666", fontSize: "12px", marginTop: "10px" },
  btnConfirmar: { width: "100%", padding: "16px", background: "#C9A227", color: "#121212", border: "none", borderRadius: "10px", fontSize: "16px", fontWeight: "700", cursor: "pointer", fontFamily: "Poppins, sans-serif", marginTop: "20px" },
};