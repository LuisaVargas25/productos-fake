import React, { useEffect, useState } from 'react';
import './style.css';

interface Producto {
  id: number;
  title: string;
  price: number;
  image: string;
}

const Favoritos = () => {
  const [favs, setFavs] = useState<Producto[]>([]);

  const cargarFavoritos = async () => {
    const guardados = JSON.parse(localStorage.getItem('favoritos') || '[]');
    
    if (guardados.length > 0) {
      try {
        const res = await fetch('https://fakeapi.net/api/v1/products');
        const data: Producto[] = await res.json();
        // Filtrar solo los que están en localStorage
        const filtrados = data.filter(p => guardados.includes(p.id));
        setFavs(filtrados);
      } catch (error) {
        console.error(error);
      }
    }
  };

  useEffect(() => {
    cargarFavoritos();
  }, []);

  const eliminarFavorito = (id: number) => {
    const guardados = JSON.parse(localStorage.getItem('favoritos') || '[]');
    const nuevos = guardados.filter((favId: number) => favId !== id);
    localStorage.setItem('favoritos', JSON.stringify(nuevos));
    setFavs(favs.filter(p => p.id !== id));
  };

  return (
    <div className="fav-container">
      <h2>Mis Favoritos</h2>
      {favs.length === 0 ? (
        <p className="vacio">No tienes productos guardados.</p>
      ) : (
        <div className="fav-lista">
          {favs.map(item => (
            <div key={item.id} className="fav-card">
              <img src={item.image} alt={item.title} />
              <div className="fav-info">
                <h4>{item.title}</h4>
                <p>${item.price}</p>
                <button onClick={() => eliminarFavorito(item.id)}>Quitar</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Favoritos;