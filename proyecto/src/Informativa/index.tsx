import React from 'react';
import './style.css';

const Informativo = () => {
  return (
    <div className="parent">

      <div className="card">

        <div className="content-box">

          <span className="card-title">Informativo</span>

          <p className="card-content">
            Esta aplicación de películas permite explorar un catálogo dinámico
            obtenido desde una API externa.
          </p>

          <p className="card-content">
            Puedes buscar películas, filtrarlas por género y ver su información
            detallada como título, año y descripción.
          </p>

          <p className="card-content">
            También puedes guardar películas favoritas en el navegador.
          </p>

          <span className="see-more">
            Aplicación de películas
          </span>

        </div>

      </div>

    </div>
  );
};

export default Informativo;