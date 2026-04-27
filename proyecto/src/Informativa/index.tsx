import React from 'react';
import './style.css';

const Informativa = () => {
  return (
    <div className="info-main">
      <div className="info-card header-card">
        <h2>Detalles del Proyecto</h2>
        <p><strong>Desarrollador:</strong> Tu Nombre Completo</p>
        <p><strong>Materia:</strong> Programación Móvil</p>
        <p><strong>Semestre:</strong> 2024-1</p>
      </div>

      <div className="info-card app-details">
        <h3>Sobre la Aplicación</h3>
        <p>Esta aplicación consume la API de <strong>FakeAPI Products</strong> para gestionar un inventario virtual, permitiendo filtrado, búsqueda y gestión de favoritos.</p>
        <div className="tech-stack">
          <span>React</span>
          <span>TypeScript</span>
          <span>React Router</span>
        </div>
      </div>

      <div className="info-card san-agustin">
        <h3>Referencia San Agustín</h3>
        <img 
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/San_Agust%C3%ADn_parque_arqueol%C3%B3gico.jpg/800px-San_Agust%C3%ADn_parque_arqueol%C3%B3gico.jpg" 
          alt="Estatua San Agustín" 
          className="agustin-img"
        />
        <div className="agustin-text">
          <h4>El Doble Yo</h4>
          <p>Representación icónica de la cultura agustiniana que simboliza la dualidad entre el ser humano y su espíritu protector animal.</p>
        </div>
      </div>
    </div>
  );
};

export default Informativa;