import React from 'react';
import { createContext, useCallback, useContext, useEffect, useReducer } from 'react';
import { api } from '../services/api';

const ProductosContext = createContext(null);

function reducer(state, action) {
  switch (action.type) {
    case 'SET': return { ...state, productos: action.payload, loading: false };
    case 'ADD': return { ...state, productos: [action.payload, ...state.productos] };
    case 'UPDATE': return { ...state, productos: state.productos.map(p => p.id === action.payload.id ? action.payload : p) };
    case 'REMOVE': return { ...state, productos: state.productos.filter(p => p.id !== action.payload) };
    case 'LOADING': return { ...state, loading: true };
    default: return state;
  }
}

export function ProductosProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, { productos: [], loading: true });

  const cargarProductos = useCallback(async () => {
    dispatch({ type: 'LOADING' });
    const { data } = await api.get('/productos.php');
    dispatch({ type: 'SET', payload: data });
  }, []);

  useEffect(() => {
    cargarProductos().catch(console.error);
  }, [cargarProductos]);

  const crearProducto = async (producto) => {
    await api.post('/productos.php', producto);
    await cargarProductos();
  };

  const actualizarProducto = async (producto) => {
    await api.put('/productos.php', producto);
    await cargarProductos();
  };

  const eliminarProducto = async (id) => {
    await api.delete(`/productos.php?id=${id}`);
    dispatch({ type: 'REMOVE', payload: id });
  };

  return (
    <ProductosContext.Provider value={{ ...state, cargarProductos, crearProducto, actualizarProducto, eliminarProducto }}>
      {children}
    </ProductosContext.Provider>
  );
}

export function useProductos() {
  const context = useContext(ProductosContext);
  if (!context) throw new Error('useProductos debe usarse dentro de ProductosProvider');
  return context;
}
