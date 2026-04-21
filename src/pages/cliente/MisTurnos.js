import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function MisTurnos() {
  const navigate = useNavigate();
  const [turnos, setTurnos] = useState([]);

  useEffect(() => {
    const usuario = JSON.parse(localStorage.getItem("usuario"));
    const reservas = JSON.parse(localStorage.getItem("reservas") || "[]");
    if (usuario) {
      setTurnos(reservas.filter(r => r.cliente === usuario.nombre));
    }
  }, []);

  const cancelar = (id) => {
    if (window.confirm("Seguro que deseas cancelar este turno?")) {
      const reservas = JSON.parse(localStorage.getItem("reservas") || "[]");
      const nuevas = reservas.filter(r => r.id !== id);
      localStorage.setItem("reservas", JSON.stringify(nuevas));
      setTurnos(turnos.filter(t => t.id !== id));
      alert("Turno cancelado");
    }
  };

  const colores = { Confirmado: "#C9A227", Pendiente: "#888", Completado: "#4caf50" };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.titulo}>Mis Turnos</h1>
        <button style={styles.btnVolver} onClick={() => navigate("/cliente/dashboard")}>Volver</button>
      </div>

      {turnos.length === 0 ? (
        <div style={styles.vacio}>
          <p style={styles.vacioTexto}>No tienes turnos reservados</p>
          <button style={styles.btnReservar} onClick={() => navigate("/cliente/reservar")}>Reservar Turno</button>
        </div>
      ) : (
        <div style={styles.lista}>
          {turnos.map((t) => (
            <div key={t.id} style={styles.card}>
              <div style={styles.cardLeft}>
                <span style={{ ...styles.estado, color: colores[t.estado] || "#888", borderColor: colores[t.estado] || "#888" }}>
                  {t.estado}
                </span>
                <h3 style={styles.servicio}>{t.servicio}</h3>
                <p style={styles.info}>Fecha: {t.fecha} - Hora: {t.hora}</p>
                <p style={styles.info}>Barbero: {t.barbero}</p>
              </div>
              <div style={styles.botones}>
                <button style={styles.btnCancelar} onClick={() => cancelar(t.id)}>Cancelar</button>
              </div>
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
  lista: { display: "flex", flexDirection: "column", gap: "20px", maxWidth: "800px", margin: "0 auto" },
  card: { background: "#1e1e1e", borderRadius: "16px", padding: "30px", border: "1px solid #2a2a2a", display: "flex", justifyContent: "space-between", alignItems: "center" },
  cardLeft: { display: "flex", flexDirection: "column", gap: "8px" },
  estado: { fontSize: "12px", fontWeight: "600", border: "1px solid", borderRadius: "20px", padding: "4px 12px", width: "fit-content" },
  servicio: { color: "#fff", fontSize: "18px", fontWeight: "600" },
  info: { color: "#888", fontSize: "14px" },
  botones: { display: "flex", gap: "10px" },
  btnCancelar: { padding: "10px 20px", borderRadius: "20px", border: "1px solid #e53935", background: "transparent", color: "#e53935", cursor: "pointer", fontFamily: "Poppins, sans-serif" },
  vacio: { textAlign: "center", marginTop: "100px" },
  vacioTexto: { color: "#888", fontSize: "18px", marginBottom: "20px" },
  btnReservar: { padding: "14px 40px", background: "#C9A227", color: "#121212", border: "none", borderRadius: "30px", cursor: "pointer", fontFamily: "Poppins, sans-serif", fontWeight: "600", fontSize: "16px" },
};