import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function GestionServicios() {
  const navigate = useNavigate();
  const [servicios, setServicios] = useState([
    { id: 1, nombre: "Corte de cabello", precio: "15000", duracion: "30" },
    { id: 2, nombre: "Arreglo de barba", precio: "10000", duracion: "20" },
    { id: 3, nombre: "Corte + Barba", precio: "22000", duracion: "50" },
    { id: 4, nombre: "Afeitado clasico", precio: "12000", duracion: "25" },
  ]);

  const [modal, setModal] = useState(false);
  const [editando, setEditando] = useState(null);
  const [form, setForm] = useState({ nombre: "", precio: "", duracion: "" });

  const abrirAgregar = () => {
    setEditando(null);
    setForm({ nombre: "", precio: "", duracion: "" });
    setModal(true);
  };

  const abrirEditar = (s) => {
    setEditando(s.id);
    setForm({ nombre: s.nombre, precio: s.precio, duracion: s.duracion });
    setModal(true);
  };

  const guardar = () => {
    if (!form.nombre || !form.precio || !form.duracion) {
      alert("Completa todos los campos");
      return;
    }
    if (editando) {
      setServicios(servicios.map(s => s.id === editando ? { ...s, ...form } : s));
    } else {
      setServicios([...servicios, { id: Date.now(), ...form }]);
    }
    setModal(false);
  };

  const eliminar = (id) => {
    if (window.confirm("Seguro que deseas eliminar este servicio?")) {
      setServicios(servicios.filter(s => s.id !== id));
    }
  };

  return (
    <div style={styles.container}>
      {modal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <h2 style={styles.modalTitulo}>{editando ? "Editar Servicio" : "Agregar Servicio"}</h2>
            <label style={styles.label}>Nombre del servicio</label>
            <input style={styles.input} value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })} placeholder="Ej: Corte de cabello" />
            <label style={styles.label}>Precio (sin puntos)</label>
            <input style={styles.input} type="number" value={form.precio} onChange={e => setForm({ ...form, precio: e.target.value })} placeholder="Ej: 15000" />
            <label style={styles.label}>Duracion (minutos)</label>
            <input style={styles.input} type="number" value={form.duracion} onChange={e => setForm({ ...form, duracion: e.target.value })} placeholder="Ej: 30" />
            <div style={styles.modalBtns}>
              <button style={styles.btnCancelar} onClick={() => setModal(false)}>Cancelar</button>
              <button style={styles.btnGuardar} onClick={guardar}>Guardar</button>
            </div>
          </div>
        </div>
      )}

      <div style={styles.header}>
        <h1 style={styles.titulo}>Gestion de Servicios</h1>
        <div style={styles.headerBtns}>
          <button style={styles.btnAgregar} onClick={abrirAgregar}>+ Agregar Servicio</button>
          <button style={styles.btnVolver} onClick={() => navigate("/admin/dashboard")}>Volver</button>
        </div>
      </div>

      <div style={styles.tableWrap}>
        <table style={styles.tabla}>
          <thead>
            <tr>
              {["Nombre", "Precio", "Duracion", "Acciones"].map(h => (
                <th key={h} style={styles.th}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {servicios.map(s => (
              <tr key={s.id} style={styles.tr}>
                <td style={styles.td}>{s.nombre}</td>
                <td style={styles.td}><span style={styles.precio}>${Number(s.precio).toLocaleString()}</span></td>
                <td style={styles.td}>{s.duracion} min</td>
                <td style={styles.td}>
                  <button style={styles.btnEditar} onClick={() => abrirEditar(s)}>Editar</button>
                  <button style={styles.btnEliminar} onClick={() => eliminar(s.id)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const styles = {
  container: { minHeight: "100vh", background: "#121212", padding: "40px" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "40px" },
  titulo: { color: "#C9A227", fontSize: "32px", fontWeight: "700" },
  headerBtns: { display: "flex", gap: "16px" },
  btnAgregar: { padding: "12px 24px", background: "#C9A227", color: "#121212", border: "none", borderRadius: "10px", cursor: "pointer", fontFamily: "Poppins, sans-serif", fontWeight: "600" },
  btnVolver: { background: "transparent", color: "#C9A227", border: "2px solid #C9A227", padding: "10px 24px", borderRadius: "30px", cursor: "pointer", fontFamily: "Poppins, sans-serif" },
  tableWrap: { background: "#1e1e1e", borderRadius: "16px", border: "1px solid #2a2a2a", overflow: "hidden" },
  tabla: { width: "100%", borderCollapse: "collapse" },
  th: { padding: "16px 20px", textAlign: "left", color: "#C9A227", fontSize: "13px", fontWeight: "600", background: "#2a2a2a", borderBottom: "1px solid #333" },
  tr: { borderBottom: "1px solid #2a2a2a" },
  td: { padding: "16px 20px", color: "#fff", fontSize: "14px" },
  precio: { color: "#C9A227", fontWeight: "600" },
  btnEditar: { padding: "6px 16px", background: "transparent", color: "#C9A227", border: "1px solid #C9A227", borderRadius: "8px", cursor: "pointer", fontFamily: "Poppins, sans-serif", marginRight: "8px" },
  btnEliminar: { padding: "6px 16px", background: "transparent", color: "#e53935", border: "1px solid #e53935", borderRadius: "8px", cursor: "pointer", fontFamily: "Poppins, sans-serif" },
  modalOverlay: { position: "fixed", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(0,0,0,0.8)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 },
  modal: { background: "#1e1e1e", borderRadius: "20px", padding: "40px", width: "420px", border: "1px solid #2a2a2a", display: "flex", flexDirection: "column" },
  modalTitulo: { color: "#C9A227", fontSize: "22px", fontWeight: "700", marginBottom: "24px" },
  label: { color: "#C9A227", fontSize: "12px", fontWeight: "600", marginBottom: "6px" },
  input: { width: "100%", padding: "12px 16px", borderRadius: "10px", border: "1px solid #333", background: "#2a2a2a", color: "#fff", fontSize: "14px", marginBottom: "16px", fontFamily: "Poppins, sans-serif", outline: "none" },
  modalBtns: { display: "flex", gap: "12px", marginTop: "10px" },
  btnCancelar: { flex: 1, padding: "12px", background: "transparent", color: "#888", border: "1px solid #333", borderRadius: "10px", cursor: "pointer", fontFamily: "Poppins, sans-serif" },
  btnGuardar: { flex: 1, padding: "12px", background: "#C9A227", color: "#121212", border: "none", borderRadius: "10px", cursor: "pointer", fontFamily: "Poppins, sans-serif", fontWeight: "600" },
};