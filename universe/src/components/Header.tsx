import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top mb-5">
      <div className="container">
        {/* LOGO QUE LLEVA AL INICIO */}
        <Link className="navbar-brand d-flex align-items-center" to="/">
          {/* Si tienes un icono SVG o imagen, iría aquí. Usaré un emoji por simplicidad */}
          <span className="me-2">🛒</span> 
          TechShop
        </Link>
        
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav" 
          aria-controls="navbarNav" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            
            {/* INICIO */}
            <li className="nav-item">
              <Link className="nav-link" to="/">Inicio</Link>
            </li>
            
            {/* PRODUCTOS (Lleva al inicio porque ahí están los productos) */}
            <li className="nav-item">
              <Link className="nav-link" to="/">Productos</Link>
            </li>
            
            {/* CONTACTO (Placeholder que lleva al inicio) */}
            <li className="nav-item">
              <Link className="nav-link" to="/">Contacto</Link>
            </li>
            
            {/* CARRITO */}
            <li className="nav-item">
              <Link className="nav-link" to="/">
                🛒 Carrito (0)
              </Link>
            </li>
            
          </ul>
        </div>
      </div>
    </nav>
  );
}