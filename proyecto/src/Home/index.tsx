import React, { useEffect, useState } from 'react';
import './style.css';

interface Producto {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

const Home = () => {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [filtrados, setFiltrados] = useState<Producto[]>([]);
  const [busqueda, setBusqueda] = useState('');

  const consultarApi = async () => {
    try {
      const res = await fetch('https://fakeapi.net/api/v1/products');
      const data = await res.json();
      setProductos(data);
      setFiltrados(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    consultarApi();
  }, []);

  const ejecutarBusqueda = (texto: string) => {
    setBusqueda(texto);
    const resultado = productos.filter((item) =>
      item.title.toLowerCase().includes(texto.toLowerCase())
    );
    setFiltrados(resultado);
  };

  const aplicarFiltro = (categoria: string) => {
    if (categoria === 'todos') {
      setFiltrados(productos);
    } else {
      const resultado = productos.filter((item) => item.category === categoria);
      setFiltrados(resultado);
    }
  };

  return (
    <div className="home-container">
      <div className="header-home">
        <input
          type="text"
          className="busqueda-input"
          placeholder="Buscar productos..."
          value={busqueda}
          onChange={(e) => ejecutarBusqueda(e.target.value)}
        />
        
        <div className="filtros-container">
          <button onClick={() => aplicarFiltro('todos')}>Todos</button>
          <button onClick={() => aplicarFiltro('Electronics')}>Electrónica</button>
          <button onClick={() => aplicarFiltro('Furniture')}>Muebles</button>
          <button onClick={() => aplicarFiltro('Shoes')}>Zapatos</button>
        </div>
      </div>

      <div className="lista-productos">
        {filtrados.map((item) => (
          <div key={item.id} className="producto-card">
            <img src={item.image} alt={item.title} className="producto-img" />
            <div className="producto-info">
              <h3>{item.title}</h3>
              <p className="categoria-tag">{item.category}</p>
              <p className="precio-texto">${item.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;