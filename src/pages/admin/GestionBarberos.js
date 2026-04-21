import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const barberosIniciales = [
  { id: 1, nombre: "Juan Martinez", inicio: "08:00", fin: "17:00", estado: "Activo", email: "juan@jms.com", password: "barbero123" },
  { id: 2, nombre: "Miguel Sanchez", inicio: "09:00", fin: "18:00", estado: "Activo", email: "miguel@jms.com", password: "barbero123" },
  { id: 3, nombre: "Santiago Lopez", inicio: "10:00", fin: "19:00", estado: "Activo", email: "santiago@jms.com", password: "barbero123" },
];

export default function GestionBarberos() {
  const navigate = useNavigate();
  const [barberos, setBarberos] = useState([]);
  const [modal, setModal] = useState(false);
  const [editando, setEditando] = useState(null);
  const [form, setForm] = useState({ nombre: "", email: "", password: "barbero123", inicio: "", fin: "", estado: "Activo" });

  useEffect(() => {
    const guardados = localStorage.getItem("barberos");
    if (guardados) setBarberos(JSON.parse(guardados));
    else {
      setBarberos(barberosIniciales);
      localStorage.setItem("barberos", JSON.stringify(barberosIniciales));
      // registrar barberos iniciales como usuarios
      const usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");
      const nuevosUsuarios = [...usuarios];
      barberosIniciales.forEach(b => {
        if (!nuevosUsuarios.find(u => u.email === b.email)) {
          nuevosUsuarios.push({ nombre: b.nombre, email: b.email, password: b.password, rol: "barbero" });
        }
      });
      localStorage.setItem("usuarios", JSON.stringify(nuevosUsuarios));
    }
  }, []);

  const guardarEnStorage = (lista) => {
    setBarberos(lista);
    localStorage.setItem("barberos", JSON.stringify(lista));
  };

  const abrirAgregar = () => {
    setEditando(null);
    setForm({ nombre: "", email: "", password: "barbero123", inicio: "", fin: "", estado: "Activo" });
    setModal(true);
  };

  const abrirEditar = (b) => {
    setEditando(b.id);
    setForm({ nombre: b.nombre, email: b.email || "", password: b.password || "barbero123", inicio: b.inicio, fin: b.fin, estado: b.estado });
    setModal(true);
  };

  const guardar = () => {
    if (!form.nombre || !form.email || !form.inicio || !form.fin) {
      alert("Completa todos los campos");
      return;
    }
    let nueva;
    if (editando) {
      nueva = barberos.map(b => b.id === editando ? { ...b, ...form } : b);
    } else {
      const nuevoBarbero = { id: Date.now(), ...form };
      nueva = [...barberos, nuevoBarbero];
      // registrar como usuario
      const usuarios = JSON.parse(localStorage.getItem("usuarios") || "[]");
      if (!usuarios.find(u => u.email === form.email)) {
        usuarios.push({ nombre: form.nombre, email: form.email, password: form.password, rol: "barbero" });
        localStorage.setItem("usuarios", JSON.stringify(usuarios));
      }
    }
    guardarEnStorage(nueva);
    setModal(false);
  };

  const eliminar = (id) => {
    if (window.confirm("Seguro que deseas eliminar este barbero?")) {
      guardarEnStorage(barberos.filter(b => b.id !== id));
    }
  };

  return (
    <div style={styles.container}>
      {modal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <h2 style={styles.modalTitulo}>{editando ? "Editar Barbero" : "Agregar Barbero"}</h2>
            <label style={styles.label}>Nombre completo</label>
            <input style={styles.input} value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })} placeholder="Nombre completo" />
            <label style={styles.label}>Correo (para iniciar sesion)</label>
            <input style={styles.input} type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="correo@ejemplo.com" />
            <label style={styles.label}>Contrasena inicial</label>
            <input style={styles.input} value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="Contrasena" />
            <label style={styles.label}>Horario inicio</label>
            <input style={styles.input} type="time" value={form.inicio} onChange={e => setForm({ ...form, inicio: e.target.value })} />
            <label style={styles.label}>Horario fin</label>
            <input style={styles.input} type="time" value={form.fin} onChange={e => setForm({ ...form, fin: e.target.value })} />
            <label style={styles.label}>Estado</label>
            <select style={styles.input} value={form.estado} onChange={e => setForm({ ...form, estado: e.target.value })}>
              <option>Activo</option>
              <option>Inactivo</option>
            </select>
            <div style={styles.modalBtns}>
              <button style={styles.btnCancelar} onClick={() => setModal(false)}>Cancelar</button>
              <button style={styles.btnGuardar} onClick={guardar}>Guardar</button>
            </div>
          </div>
        </div>
      )}

      <div style={styles.header}>
        <h1 style={styles.titulo}>Gestion de Barberos</h1>
        <div style={styles.headerBtns}>
          <button style={styles.btnAgregar} onClick={abrirAgregar}>+ Agregar Barbero</button>
          <button style={styles.btnVolver} onClick={() => navigate("/admin/dashboard")}>Volver</button>
        </div>
      </div>

      <div style={styles.tableWrap}>
        <table style={styles.tabla}>
          <thead>
            <tr>
              {["Nombre", "Correo", "Horario Inicio", "Horario Fin", "Estado", "Acciones"].map(h => (
                <th key={h} style={styles.th}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {barberos.map(b => (
              <tr key={b.id} style={styles.tr}>
                <td style={styles.td}>{b.nombre}</td>
                <td style={styles.td}>{b.email}</td>
                <td style={styles.td}>{b.inicio}</td>
                <td style={styles.td}>{b.fin}</td>
                <td style={styles.td}>
                  <span style={{ ...styles.badge, background: b.estado === "Activo" ? "#C9A22733" : "#33333380", color: b.estado === "Activo" ? "#C9A227" : "#888" }}>
                    {b.estado}
                  </span>
                </td>
                <td style={styles.td}>
                  <button style={styles.btnEditar} onClick={() => abrirEditar(b)}>Editar</button>
                  <button style={styles.btnEliminar} onClick={() => eliminar(b.id)}>Eliminar</button>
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
  badge: { padding: "4px 12px", borderRadius: "20px", fontSize: "12px", fontWeight: "600" },
  btnEditar: { padding: "6px 16px", background: "transparent", color: "#C9A227", border: "1px solid #C9A227", borderRadius: "8px", cursor: "pointer", fontFamily: "Poppins, sans-serif", marginRight: "8px" },
  btnEliminar: { padding: "6px 16px", background: "transparent", color: "#e53935", border: "1px solid #e53935", borderRadius: "8px", cursor: "pointer", fontFamily: "Poppins, sans-serif" },
  modalOverlay: { position: "fixed", top: 0, left: 0, width: "100%", height: "100%", background: "rgba(0,0,0,0.8)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 },
  modal: { background: "#1e1e1e", borderRadius: "20px", padding: "40px", width: "420px", border: "1px solid #2a2a2a", display: "flex", flexDirection: "column", maxHeight: "90vh", overflowY: "auto" },
  modalTitulo: { color: "#C9A227", fontSize: "22px", fontWeight: "700", marginBottom: "24px" },
  label: { color: "#C9A227", fontSize: "12px", fontWeight: "600", marginBottom: "6px" },
  input: { width: "100%", padding: "12px 16px", borderRadius: "10px", border: "1px solid #333", background: "#2a2a2a", color: "#fff", fontSize: "14px", marginBottom: "16px", fontFamily: "Poppins, sans-serif", outline: "none" },
  modalBtns: { display: "flex", gap: "12px", marginTop: "10px" },
  btnCancelar: { flex: 1, padding: "12px", background: "transparent", color: "#888", border: "1px solid #333", borderRadius: "10px", cursor: "pointer", fontFamily: "Poppins, sans-serif" },
  btnGuardar: { flex: 1, padding: "12px", background: "#C9A227", color: "#121212", border: "none", borderRadius: "10px", cursor: "pointer", fontFamily: "Poppins, sans-serif", fontWeight: "600" },
};