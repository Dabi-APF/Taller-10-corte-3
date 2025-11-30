import { useLocation, useNavigate } from 'react-router-dom';
import type { Producto } from '../../services/ecommerce/productos.services';

export default function Detail() {
  const location = useLocation();
  const navigate = useNavigate();

  // Recuperamos el objeto producto que enviaste desde la ProductCard
  const producto = location.state as Producto;

  // Validación: Si alguien entra directo por URL sin pasar por el home
  if (!producto) {
    return (
      <div className="container py-5 text-center">
        <div className="alert alert-warning">
          <h2 className="alert-heading">Producto no encontrado</h2>
          <p>No se han recibido los detalles del producto.</p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            Volver al Inicio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-5">
      {/* Botón para volver atrás */}
      <div className="mb-4">
        <button 
          className="btn btn-outline-secondary"
          onClick={() => navigate(-1)} 
        >
          &larr; Volver a la tienda
        </button>
      </div>

      <div className="card shadow-lg border-0 overflow-hidden">
        <div className="row g-0">
          
          {/* COLUMNA IZQUIERDA: IMAGEN */}
          <div className="col-md-6 bg-light d-flex align-items-center justify-content-center p-5">
            {producto.imagen ? (
              <img 
                src={producto.imagen} 
                alt={producto.nombre} 
                className="img-fluid rounded shadow-sm"
                style={{ maxHeight: '500px', objectFit: 'contain', width: '100%' }}
              />
            ) : (
              <div className="text-muted p-5 border rounded">Sin imagen disponible</div>
            )}
          </div>

          {/* COLUMNA DERECHA: INFORMACIÓN */}
          <div className="col-md-6">
            <div className="card-body p-4 p-md-5 d-flex flex-column h-100">
              
              <div className="mb-2">
                <span className="badge bg-primary text-uppercase me-2">
                  {producto.categoria || 'General'}
                </span>
                <span className={`badge ${producto.stock > 0 ? 'bg-success' : 'bg-danger'}`}>
                  {producto.stock > 0 ? `Stock: ${producto.stock}` : 'Agotado'}
                </span>
              </div>

              <h1 className="display-5 fw-bold mb-3">{producto.nombre}</h1>

              <h2 className="text-primary fw-bold mb-4">
                $ {producto.precio.toFixed(2)}
              </h2>

              <p className="card-text lead text-muted mb-5">
                {producto.descripcion}
              </p>

              <div className="mt-auto d-grid gap-2 d-md-block">
                <button 
                  className="btn btn-primary btn-lg px-5 me-md-2"
                  disabled={producto.stock === 0}
                >
                  Comprar Ahora
                </button>
                <button className="btn btn-outline-dark btn-lg px-4">
                  Añadir al carrito
                </button>
              </div>
              
              <div className="mt-4 text-muted small">
                ID del producto: {producto.id}
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}