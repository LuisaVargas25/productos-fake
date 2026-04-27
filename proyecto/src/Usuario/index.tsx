import React from 'react';
import './style.css';

const Usuarios = () => {
  const usuarioInfo = {
    nombre: "Nombre del Estudiante",
    id: "202410055",
    carrera: "Ingeniería de Sistemas",
    correo: "estudiante@sanagustin.edu.co",
    estado: "Activo"
  };

  return (
    <div className="user-container">
      <div className="user-header">
        <div className="avatar-circle">
          <img 
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png" 
            alt="Avatar" 
          />
        </div>
        <h2>{usuarioInfo.nombre}</h2>
        <span className="badge">{usuarioInfo.estado}</span>
      </div>

      <div className="user-body">
        <div className="data-row">
          <p className="label">Código Estudiantil</p>
          <p className="value">{usuarioInfo.id}</p>
        </div>
        <div className="data-row">
          <p className="label">Programa Académico</p>
          <p className="value">{usuarioInfo.carrera}</p>
        </div>
        <div className="data-row">
          <p className="label">Correo Institucional</p>
          <p className="value">{usuarioInfo.correo}</p>
        </div>
      </div>

      <button className="btn-logout">Cerrar Sesión</button>
    </div>
  );
};

export default Usuarios;
