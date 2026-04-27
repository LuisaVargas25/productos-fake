import { BrowserRouter, Route, Routes, Link } from "react-router-dom";
import "./App.css";

import Home from "./Home";
import Favoritos from "./Favoritos";
import Original from "./Original";
import Informativa from "./Informativa";
import Usuario from "./Usuario";
import Detalle from "./Detalles";

function App() {
  return (
    <BrowserRouter>
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favoritos" element={<Favoritos />} />
          <Route path="/original" element={<Original />} />
          <Route path="/informativa" element={<Informativa />} />
          <Route path="/usuario" element={<Usuario />} />
          <Route path="/detalle/:id" element={<Detalle />} />
        </Routes>
      </div>

      
      <nav className="c-menu">
        <Link to="/" className="menu-item">
          <img src="https://cdn-icons-png.freepik.com/256/3661/3661280.png" alt="home" />
          <p>Home</p>
        </Link>
        <Link to="/favoritos" className="menu-item">
          <img src="https://cdn-icons-png.flaticon.com/512/1721/1721922.png" alt="favoritos" />
          <p>Favoritos</p>
        </Link>
        <Link to="/original" className="menu-item">
          <img src="https://cdn-icons-png.flaticon.com/512/3712/3712144.png" alt="original" />
          <p>Original</p>
        </Link>
        <Link to="/informativa" className="menu-item">
          <img src="https://cdn-icons-png.flaticon.com/512/4403/4403289.png" alt="informativa" />
          <p>Info</p>
        </Link>
        <Link to="/usuario" className="menu-item">
          <img src="https://cdn-icons-png.flaticon.com/512/6073/6073873.png" alt="usuario" />
          <p>Usuario</p>
        </Link>
      </nav>
    </BrowserRouter>
  );
}

export default App;