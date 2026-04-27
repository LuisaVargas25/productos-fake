import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './style.css';

const Favoritos = () => {
  const [favs, setFavs] = useState<any[]>([]);

  const cargarFavoritos = () => {
    const data = localStorage.getItem('favs');
    if (data) {
      setFavs(JSON.parse(data));
    } else {
      setFavs([]);
    }
  };

  const eliminarFavorito = (id: number) => {
    const nuevos = favs.filter((m: any) => m.id !== id);
    setFavs(nuevos);
    localStorage.setItem('favs', JSON.stringify(nuevos));
  };

  useEffect(() => {
    cargarFavoritos();
  }, []);

  const getImage = (m: any) => {
    return m.image_url || 'https://via.placeholder.com/150';
  };

  return (
    <div className="fav-container">
      <h2>Favoritos</h2>

      <div className="fav-lista">
        {favs.length > 0 ? (
          favs.map((m: any) => (
            <div key={m.id} className="fav-card">

              <Link to={`/detalle/${m.id}`}>
                <img src={getImage(m)} alt={m.title} />
              </Link>

              <h3>{m.title}</h3>
              <p>{m.genre}</p>

              <button onClick={() => eliminarFavorito(m.id)}>
                Eliminar
              </button>

            </div>
          ))
        ) : (
          <p>No hay favoritos</p>
        )}
      </div>
    </div>
  );
};

export default Favoritos;