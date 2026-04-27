import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import './style.css';

const Detalle = () => {
  const { id } = useParams();
  const [pelicula, setPelicula] = useState<any>(null);

  const obtenerDetalle = async () => {
    try {
      const res = await fetch('https://devsapihub.com/api-movies');
      const data = await res.json();

      const lista = Array.isArray(data)
        ? data
        : data.data || data.results || [];

      const encontrada = lista.find((p: any) => p.id == id);

      setPelicula(encontrada);
    } catch (error) {
      console.log('Error cargando el detalle de la película');
    }
  };

  useEffect(() => {
    obtenerDetalle();
  }, [id]);

  if (!pelicula) {
    return <p className="cargando">Cargando información de la película...</p>;
  }

  return (
    <div className="detalle-contenedor">

      <div className="detalle-tarjeta">

        <img
          src={pelicula.image_url || 'https://via.placeholder.com/300'}
          alt={pelicula.title}
          className="imagen-detalle"
        />

        <div className="info-detalle">
          <h2>{pelicula.title}</h2>

          <p><span>Título:</span> {pelicula.title}</p>
          <p><span>Género:</span> {pelicula.genre}</p>
          <p><span>Año de estreno:</span> {pelicula.year}</p>

          <p>
            <span>Descripción:</span>{' '}
            {pelicula.description || 'No disponible'}
          </p>
        </div>

      </div>

    </div>
  );
};

export default Detalle;