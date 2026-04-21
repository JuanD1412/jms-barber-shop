import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function AgendaBarbero() {
  const navigate = useNavigate();
  const [turnos, setTurnos] = useState([]);
  const [nombreBarbero, setNombreBarbero] = useState("");

  useEffect(() => {
    const u = JSON.parse(localStorage.getItem("usuario"));
    if (u) setNombreBarbero(u.nombre);
    const reservas = JSON.parse(localStorage.getItem("reservas") || "[]");
    if (u) {
      const misTurnos = reservas.filter(r => r.barbero === u.nombre);
      setTurnos(misTurnos);
    }
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.titulo}>Mi Agenda</h1>
          <p style={styles.sub}>Turnos asignados a {nombreBarbero}</p>
        </div>
        <button style={styles.btnVolver} onClick={() => navigate("/barbero/dashboard")}>Volver</button>
      </div>

      {turnos.length === 0 ? (
        <div style={styles.vacio}>
          <p style={styles.vacioTexto}>No tienes turnos asignados</p>
        </div>
      ) : (
        <div style={styles.lista}>
          {turnos.map((t, i) => (
            <div key={i} style={styles.card}>
              <div style={styles.hora}>{t.hora}</div>
              <div style={styles.info}>
                <h3 style={styles.cliente}>{t.cliente}</h3>
                <p style={styles.servicio}>{t.servicio}</p>
                <p style={styles.fecha}>Fecha: {t.fecha}</p>
              </div>
              <span style={{
                ...styles.estado,
                background: t.estado === "Confirmado" ? "#C9A227" : "#2a2a2a",
                color: t.estado === "Confirmado" ? "#121212" : "#888"
              }}>
                {t.estado}
              </span>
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
  sub: { color: "#888", fontSize: "14px", marginTop: "4px" },
  btnVolver: { background: "transparent", color: "#C9A227", border: "2px solid #C9A227", padding: "10px 24px", borderRadius: "30px", cursor: "pointer", fontFamily: "Poppins, sans-serif" },
  lista: { display: "flex", flexDirection: "column", gap: "16px", maxWidth: "800px", margin: "0 auto" },
  card: { background: "#1e1e1e", borderRadius: "16px", padding: "24px 30px", border: "1px solid #2a2a2a", display: "flex", alignItems: "center", gap: "30px" },
  hora: { color: "#C9A227", fontSize: "22px", fontWeight: "700", minWidth: "70px" },
  info: { flex: 1 },
  cliente: { color: "#fff", fontSize: "16px", fontWeight: "600" },
  servicio: { color: "#888", fontSize: "14px" },
  fecha: { color: "#666", fontSize: "12px", marginTop: "4px" },
  estado: { padding: "6px 16px", borderRadius: "20px", fontSize: "13px", fontWeight: "600" },
  vacio: { textAlign: "center", marginTop: "100px" },
  vacioTexto: { color: "#888", fontSize: "18px" },
};