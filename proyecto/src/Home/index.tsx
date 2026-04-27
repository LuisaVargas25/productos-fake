import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './style.css';

const Home = () => {
  const [movies, setMovies] = useState<any[]>([]);
  const [filtrados, setFiltrados] = useState<any[]>([]);
  const [busqueda, setBusqueda] = useState('');

  const consultarApi = async () => {
    try {
      const res = await fetch('https://devsapihub.com/api-movies');
      const json = await res.json();

      const lista = Array.isArray(json)
        ? json
        : json.data || json.results || [];

      setMovies(lista);
      setFiltrados(lista);
    } catch (error) {
      console.log('error');
    }
  };

  useEffect(() => {
    consultarApi();
  }, []);

  const buscar = (texto: string) => {
    setBusqueda(texto);

    const resultado = movies.filter((m: any) =>
      m.title.toLowerCase().includes(texto.toLowerCase())
    );

    setFiltrados(resultado);
  };

  const filtrar = (tipo: string) => {
    if (tipo === 'todos') {
      setFiltrados(movies);
      return;
    }

    const resultado = movies.filter((m: any) =>
      m.genre.toLowerCase().includes(tipo)
    );

    setFiltrados(resultado);
  };

  const getImage = (m: any) => {
    return m.image_url || 'https://via.placeholder.com/150';
  };

  const agregarFavorito = (movie: any) => {
    let favs = JSON.parse(localStorage.getItem('favs') || '[]');

    const existe = favs.find((f: any) => f.id === movie.id);

    if (!existe) {
      favs.push(movie);
      localStorage.setItem('favs', JSON.stringify(favs));
    }
  };

  return (
    <div className="home-container">

      <input
        type="text"
        placeholder="Buscar"
        value={busqueda}
        onChange={(e) => buscar(e.target.value)}
      />

      <div className="filtros">
        <button onClick={() => filtrar('todos')}>Todos</button>
        <button onClick={() => filtrar('drama')}>Drama</button>
        <button onClick={() => filtrar('action')}>Action</button>
        <button onClick={() => filtrar('comedy')}>Comedy</button>
      </div>

      <div className="lista">
        {filtrados.map((m: any) => (
          <div key={m.id} className="card">

            <img src={getImage(m)} alt={m.title} />

            <h3>{m.title}</h3>
            <p>{m.genre}</p>
            <p>{m.year}</p>

            <div className="botones">
              <Link to={`/detalle/${m.id}`}>
                <button>Ver</button>
              </Link>

              <button onClick={() => agregarFavorito(m)}>
                Favorito
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};

export default Home;