
import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { useProductos } from '../context/ProductosContext';

export default function Movimientos() {
  const { productos, cargarProductos } = useProductos();

  const [movimientos, setMovimientos] = useState([]);
  const [form, setForm] = useState({
    producto_id: '',
    tipo: 'ENTRADA',
    cantidad: 1,
    observacion: ''
  });
  const [mensaje, setMensaje] = useState('');
  const [loading, setLoading] = useState(true);

  async function cargar() {
    try {
      setLoading(true);
      const { data } = await api.get('/movimientos.php');
      setMovimientos(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error al cargar movimientos:', error);
      setMensaje('No fue posible cargar el historial.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    cargar();
  }, []);

  async function enviar(e) {
    e.preventDefault();

    try {
      await api.post('/movimientos.php', {
        ...form,
        producto_id: Number(form.producto_id),
        cantidad: Number(form.cantidad)
      });

      setMensaje('Movimiento registrado correctamente.');

      setForm({
        producto_id: '',
        tipo: 'ENTRADA',
        cantidad: 1,
        observacion: ''
      });

      await Promise.all([cargar(), cargarProductos()]);
    } catch (error) {
      console.error('Error al registrar movimiento:', error);
      setMensaje(
        error.response?.data?.error ||
        'No fue posible registrar el movimiento.'
      );
    }
  }

  return (
    <section className="panel">
      <h2>Movimientos de inventario</h2>

      <form className="form-grid" onSubmit={enviar}>
        <select
          value={form.producto_id}
          onChange={e =>
            setForm({ ...form, producto_id: e.target.value })
          }
          required
        >
          <option value="">Selecciona un producto</option>
          {productos.map(p => (
            <option key={p.id} value={p.id}>
              {p.codigo} - {p.nombre}
            </option>
          ))}
        </select>

        <select
          value={form.tipo}
          onChange={e =>
            setForm({ ...form, tipo: e.target.value })
          }
        >
          <option value="ENTRADA">Entrada</option>
          <option value="SALIDA">Salida</option>
        </select>

        <input
          type="number"
          min="1"
          value={form.cantidad}
          onChange={e =>
            setForm({ ...form, cantidad: e.target.value })
          }
          required
        />

        <input
          placeholder="Observación"
          value={form.observacion}
          onChange={e =>
            setForm({ ...form, observacion: e.target.value })
          }
        />

        <button type="submit">Guardar movimiento</button>
      </form>

      {mensaje && <p role="status">{mensaje}</p>}

      <h3>Historial</h3>

      {loading ? (
        <p>Cargando movimientos...</p>
      ) : movimientos.length === 0 ? (
        <p>No hay movimientos registrados todavía.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Producto</th>
                <th>Tipo</th>
                <th>Cantidad</th>
                <th>Antes</th>
                <th>Después</th>
                <th>Observación</th>
              </tr>
            </thead>

            <tbody>
              {movimientos.map(m => (
                <tr key={m.id}>
                  <td>{m.created_at}</td>
                  <td>{m.codigo} - {m.nombre}</td>
                  <td>{m.tipo}</td>
                  <td>{m.cantidad}</td>
                  <td>{m.stock_antes}</td>
                  <td>{m.stock_despues}</td>
                  <td>{m.observacion}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
