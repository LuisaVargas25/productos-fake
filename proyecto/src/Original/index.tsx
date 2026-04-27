import { useEffect, useState } from 'react';
import './style.css';

const Original = () => {
  const [movies, setMovies] = useState<any[]>([]);
  const [movieRandom, setMovieRandom] = useState<any>(null);

  const consultarApi = async () => {
    try {
      const res = await fetch('https://devsapihub.com/api-movies');
      const json = await res.json();

      const lista = Array.isArray(json)
        ? json
        : json.data || json.results || [];

      setMovies(lista);
    } catch (error) {
      console.log('error');
    }
  };

  useEffect(() => {
    consultarApi();
  }, []);

  const recomendar = () => {
    if (movies.length === 0) return;

    const random = Math.floor(Math.random() * movies.length);
    setMovieRandom(movies[random]);
  };

  const getImage = (m: any) => {
    return m.image_url || 'https://via.placeholder.com/150';
  };

  return (
    <div className="original-container">

      <h2>Recomendación de película</h2>

      <button onClick={recomendar}>
        Generar película aleatoria
      </button>

      {movieRandom && (
        <div className="card-original">

          <img src={getImage(movieRandom)} alt={movieRandom.title} />

          <h3>{movieRandom.title}</h3>
          <p>{movieRandom.genre}</p>
          <p>{movieRandom.year}</p>
          <p>{movieRandom.stars} estrellas</p>

        </div>
      )}

    </div>
  );
};

export default Original;