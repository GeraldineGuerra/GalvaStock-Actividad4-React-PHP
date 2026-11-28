import React from 'react';
import { NavLink, Route, Routes } from 'react-router-dom';
import Inicio from './pages/Inicio';
import Productos from './pages/Productos';
import Movimientos from './pages/Movimientos';

export default function App() {
  return <div className="app">
    <header><h1>GalvaStock</h1><p>Gestión de inventario de terminados galvánicos</p></header>
    <nav>
      <NavLink to="/">Inicio</NavLink>
      <NavLink to="/productos">Productos</NavLink>
      <NavLink to="/movimientos">Movimientos</NavLink>
    </nav>
    <main><Routes>
      <Route path="/" element={<Inicio />} />
      <Route path="/productos" element={<Productos />} />
      <Route path="/movimientos" element={<Movimientos />} />
    </Routes></main>
    <footer>GalvaStock – Actividad 4 | React + PHP + MySQL</footer>
  </div>;
}
