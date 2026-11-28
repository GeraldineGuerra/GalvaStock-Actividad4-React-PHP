
import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { useProductos } from '../context/ProductosContext';

export default function Inicio() {
  const { productos, loading } = useProductos();
  const [movimientos, setMovimientos] = useState([]);

  useEffect(() => {
    api.get('/movimientos.php')
      .then(({ data }) => setMovimientos(Array.isArray(data) ? data : []))
      .catch(error => console.error('Error al cargar movimientos:', error));
  }, []);

  const totalProductos = productos.length;

  const totalUnidades = productos.reduce(
    (total, producto) => total + Number(producto.stock),
    0
  );

  const stockBajo = productos.filter(
    producto => Number(producto.stock) <= Number(producto.stock_minimo)
  ).length;

  const ultimosMovimientos = movimientos.slice(0, 5);

  return (
    <section className="panel">
      <h2>Panel de GalvaStock</h2>
      <p>Resumen general del inventario de terminados galvánicos.</p>

      {loading ? (
        <p>Cargando información...</p>
      ) : (
        <>
          <div className="dashboard-grid">
            <article className="dashboard-card">
              <h3>Productos registrados</h3>
              <p>{totalProductos}</p>
            </article>

            <article className="dashboard-card">
              <h3>Unidades en inventario</h3>
              <p>{totalUnidades}</p>
            </article>

            <article className="dashboard-card">
              <h3>Productos con stock bajo</h3>
              <p>{stockBajo}</p>
            </article>

            <article className="dashboard-card">
              <h3>Movimientos registrados</h3>
              <p>{movimientos.length}</p>
            </article>
          </div>

          <h3>Productos registrados</h3>

          {productos.length === 0 ? (
            <p>No hay productos registrados.</p>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Código</th>
                    <th>Producto</th>
                    <th>Stock</th>
                    <th>Stock mínimo</th>
                    <th>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {productos.map(producto => (
                    <tr key={producto.id}>
                      <td>{producto.codigo}</td>
                      <td>{producto.nombre}</td>
                      <td>{producto.stock}</td>
                      <td>{producto.stock_minimo}</td>
                      <td>
                        {Number(producto.stock) <= Number(producto.stock_minimo)
                          ? 'Stock bajo'
                          : 'Disponible'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <h3>Últimos movimientos</h3>

          {ultimosMovimientos.length === 0 ? (
            <p>No hay movimientos registrados.</p>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Fecha</th>
                    <th>Producto</th>
                    <th>Tipo</th>
                    <th>Cantidad</th>
                  </tr>
                </thead>
                <tbody>
                  {ultimosMovimientos.map(movimiento => (
                    <tr key={movimiento.id}>
                      <td>{movimiento.created_at}</td>
                      <td>{movimiento.codigo} - {movimiento.nombre}</td>
                      <td>{movimiento.tipo}</td>
                      <td>{movimiento.cantidad}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </section>
  );
}
