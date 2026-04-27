import React, { useEffect, useState } from 'react';
import './style.css';

interface Producto {
  id: number;
  title: string;
  price: number;
}

const Original = () => {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [seleccionado, setSeleccionado] = useState<Producto | null>(null);
  const [cuotas, setCuotas] = useState(1);

  useEffect(() => {
    fetch('https://fakeapi.net/api/v1/products')
      .then(res => res.json())
      .then(data => setProductos(data.slice(0, 10))); // Solo los primeros 10 para el simulador
  }, []);

  const calcularCuota = () => {
    if (!seleccionado) return 0;
    return (seleccionado.price / cuotas).toFixed(2);
  };

  return (
    <div className="original-container">
      <h2>Simulador de Crédito</h2>
      <div className="card-simulador">
        <label>Selecciona un producto:</label>
        <select onChange={(e) => {
          const p = productos.find(x => x.id === parseInt(e.target.value));
          setSeleccionado(p || null);
        }}>
          <option value="">Elegir...</option>
          {productos.map(p => (
            <option key={p.id} value={p.id}>{p.title}</option>
          ))}
        </select>

        {seleccionado && (
          <div className="resultado">
            <p className="precio-base">Precio Contado: <span>${seleccionado.price}</span></p>
            
            <label>Número de cuotas: {cuotas}</label>
            <input 
              type="range" 
              min="1" 
              max="24" 
              value={cuotas} 
              onChange={(e) => setCuotas(parseInt(e.target.value))} 
            />

            <div className="pago-mensual">
              <h3>Pago Mensual</h3>
              <p className="monto">${calcularCuota()}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Original;