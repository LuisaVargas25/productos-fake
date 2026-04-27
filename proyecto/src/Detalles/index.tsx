import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './style.css';

interface Producto {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

const Detalle = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState<Producto | null>(null);

  useEffect(() => {
    fetch(`https://fakeapi.net/api/v1/products/${id}`)
      .then(res => res.json())
      .then(data => setItem(data))
      .catch(err => console.error(err));
  }, [id]);

  if (!item) return <div className="cargando">Cargando detalle...</div>;

  return (
    <div className="detalle-container">
      <button className="btn-volver" onClick={() => navigate(-1)}>← Volver</button>
      
      <div className="detalle-card">
        <img src={item.image} alt={item.title} className="detalle-img" />
        
        <div className="detalle-info">
          <span className="detalle-cat">{item.category}</span>
          <h2 className="detalle-titulo">{item.title}</h2>
          <p className="detalle-precio">${item.price}</p>
          <p className="detalle-desc">{item.description}</p>
          
          <button className="btn-accion">Añadir al carrito</button>
        </div>
      </div>
    </div>
  );
};

export default Detalle;