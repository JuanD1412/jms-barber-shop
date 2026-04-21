import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function ConfirmarTurno() {
  const navigate = useNavigate();
  const [turnos, setTurnos] = useState([]);

  useEffect(() => {
    const u = JSON.parse(localStorage.getItem("usuario"));
    const reservas = JSON.parse(localStorage.getItem("reservas") || "[]");
    if (u) {
      const misTurnos = reservas.filter(r => r.barbero === u.nombre && r.estado === "Pendiente");
      setTurnos(misTurnos);
    }
  }, []);

  const confirmar = (id) => {
    const reservas = JSON.parse(localStorage.getItem("reservas") || "[]");
    const nuevas = reservas.map(r => r.id === id ? { ...r, estado: "Confirmado" } : r);
    localStorage.setItem("reservas", JSON.stringify(nuevas));
    setTurnos(turnos.filter(t => t.id !== id));
    alert("Turno confirmado exitosamente");
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.titulo}>Confirmar Turnos</h1>
        <button style={styles.btnVolver} onClick={() => navigate("/barbero/dashboard")}>Volver</button>
      </div>

      {turnos.length === 0 ? (
        <div style={styles.vacio}>
          <p style={styles.vacioTexto}>No hay turnos pendientes</p>
        </div>
      ) : (
        <div style={styles.lista}>
          {turnos.map((t) => (
            <div key={t.id} style={styles.card}>
              <div>
                <h3 style={styles.cliente}>{t.cliente}</h3>
                <p style={styles.info}>Hora: {t.hora} - Servicio: {t.servicio}</p>
                <p style={styles.fecha}>Fecha: {t.fecha}</p>
              </div>
              <button style={styles.btnConfirmar} onClick={() => confirmar(t.id)}>
                Confirmar
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { minHeight: "100vh", background: "#121212", padding: "40px" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "40px" },
  titulo: { color: "#C9A227", fontSize: "32px", fontWeight: "700" },
  btnVolver: { background: "transparent", color: "#C9A227", border: "2px solid #C9A227", padding: "10px 24px", borderRadius: "30px", cursor: "pointer", fontFamily: "Poppins, sans-serif" },
  lista: { display: "flex", flexDirection: "column", gap: "16px", maxWidth: "800px", margin: "0 auto" },
  card: { background: "#1e1e1e", borderRadius: "16px", padding: "24px 30px", border: "1px solid #2a2a2a", display: "flex", justifyContent: "space-between", alignItems: "center" },
  cliente: { color: "#fff", fontSize: "18px", fontWeight: "600", marginBottom: "6px" },
  info: { color: "#888", fontSize: "14px" },
  fecha: { color: "#666", fontSize: "12px", marginTop: "4px" },
  btnConfirmar: { padding: "10px 24px", background: "#C9A227", color: "#121212", border: "none", borderRadius: "20px", cursor: "pointer", fontFamily: "Poppins, sans-serif", fontWeight: "600" },
  vacio: { textAlign: "center", marginTop: "100px" },
  vacioTexto: { color: "#888", fontSize: "18px" },
};