import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import DashboardCliente from './pages/cliente/DashboardCliente';
import ReservarTurno from './pages/cliente/ReservarTurno';
import MisTurnos from './pages/cliente/MisTurnos';
import DashboardBarbero from './pages/barbero/DashboardBarbero';
import AgendaBarbero from './pages/barbero/AgendaBarbero';
import ConfirmarTurno from './pages/barbero/ConfirmarTurno';
import DashboardAdmin from './pages/admin/DashboardAdmin';
import GestionBarberos from './pages/admin/GestionBarberos';
import GestionServicios from './pages/admin/GestionServicios';
import CalendarioAdmin from './pages/admin/CalendarioAdmin';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/cliente/dashboard" element={<DashboardCliente />} />
        <Route path="/cliente/reservar" element={<ReservarTurno />} />
        <Route path="/cliente/mis-turnos" element={<MisTurnos />} />
        <Route path="/barbero/dashboard" element={<DashboardBarbero />} />
        <Route path="/barbero/agenda" element={<AgendaBarbero />} />
        <Route path="/barbero/confirmar" element={<ConfirmarTurno />} />
        <Route path="/admin/dashboard" element={<DashboardAdmin />} />
        <Route path="/admin/barberos" element={<GestionBarberos />} />
        <Route path="/admin/servicios" element={<GestionServicios />} />
        <Route path="/admin/calendario" element={<CalendarioAdmin />} />
      </Routes>
    </Router>
  );
}

export default App;