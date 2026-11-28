import React, { useState } from 'react';
import { useProductos } from '../context/ProductosContext';

const inicial = { codigo: '', nombre: '', tipo_terminado: '', unidad: 'unidad', stock: 0, stock_minimo: 0, ubicacion: '' };

export default function Productos() {
  const { productos, loading, crearProducto, eliminarProducto } = useProductos();
  const [form, setForm] = useState(inicial);
  const [mensaje, setMensaje] = useState('');

  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function enviar(e) {
    e.preventDefault();
    try {
      await crearProducto({ ...form, stock: Number(form.stock), stock_minimo: Number(form.stock_minimo) });
      setForm(inicial);
      setMensaje('Producto registrado correctamente.');
    } catch (error) {
      setMensaje(error.response?.data?.error || 'No fue posible registrar el producto.');
    }
  }

  async function borrar(id) {
    if (!window.confirm('¿Deseas eliminar este producto?')) return;
    try { await eliminarProducto(id); }
    catch { setMensaje('No se pudo eliminar. Verifica si tiene movimientos asociados.'); }
  }

  return (
    <section className="panel">
      <h2>Productos</h2>
      <form className="form-grid" onSubmit={enviar}>
        <input name="codigo" placeholder="Código" value={form.codigo} onChange={cambiar} required />
        <input name="nombre" placeholder="Nombre" value={form.nombre} onChange={cambiar} required />
        <input name="tipo_terminado" placeholder="Tipo de terminado" value={form.tipo_terminado} onChange={cambiar} required />
        <input name="unidad" placeholder="Unidad" value={form.unidad} onChange={cambiar} />
        <input name="stock" type="number" min="0" placeholder="Stock inicial" value={form.stock} onChange={cambiar} />
        <input name="stock_minimo" type="number" min="0" placeholder="Stock mínimo" value={form.stock_minimo} onChange={cambiar} />
        <input name="ubicacion" placeholder="Ubicación" value={form.ubicacion} onChange={cambiar} />
        <button type="submit">Registrar producto</button>
      </form>
      {mensaje && <p role="status">{mensaje}</p>}
      <h3>Listado</h3>
      {loading ? <p>Cargando...</p> : (
        <div className="table-wrap"><table>
          <thead><tr><th>Código</th><th>Producto</th><th>Tipo</th><th>Stock</th><th>Ubicación</th><th>Acción</th></tr></thead>
          <tbody>{productos.map(p => <tr key={p.id}>
            <td>{p.codigo}</td><td>{p.nombre}</td><td>{p.tipo_terminado}</td><td>{p.stock}</td><td>{p.ubicacion}</td>
            <td><button className="danger" onClick={() => borrar(p.id)}>Eliminar</button></td>
          </tr>)}</tbody>
        </table></div>
      )}
    </section>
  );
}
