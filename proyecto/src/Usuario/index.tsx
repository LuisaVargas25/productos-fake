import React from 'react';
import './style.css';

const Usuario = () => {
  const usuario = {
    nombre: "Carlos Ramírez",
    correo: "carlos.ramirez@mail.com",
    rol: "Espectador",
    favoritos: 5,
    estado: "Activo"
  };

  return (
    <div className="perfil-contenedor">

      <div className="perfil-tarjeta">

        <h2>Perfil de Usuario</h2>

        <div className="perfil-info">
          <p><strong>Nombre:</strong> {usuario.nombre}</p>
          <p><strong>Correo:</strong> {usuario.correo}</p>
          <p><strong>Rol:</strong> {usuario.rol}</p>
          <p><strong>Películas favoritas:</strong> {usuario.favoritos}</p>
          <p><strong>Estado:</strong> {usuario.estado}</p>
        </div>

      </div>

    </div>
  );
};

export default Usuario;