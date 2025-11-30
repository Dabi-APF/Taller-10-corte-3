import type { Producto } from '../services/ecommerce/productos.services';
import { useState } from 'react';
import { Link } from 'react-router-dom'; // 1. Importación necesaria

interface ProductCardProps {
  producto: Producto;
  onAddCart?: (producto: Producto) => void;
}

export default function ProductCard({ producto, onAddCart }: ProductCardProps) {
  const [imageError, setImageError] = useState(false);

  const handleAddCart = () => {
    if (onAddCart) {
      onAddCart(producto);
    }
  };

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <div className="card h-100 shadow-sm hover-shadow">
      {/* 2. Hacemos clickeable la imagen envolviéndola en Link y pasando el state */}
      <Link to={`/item/${producto.id}`} state={producto} style={{ textDecoration: 'none' }}>
        <div style={{ height: '200px', overflow: 'hidden', backgroundColor: '#f0f0f0' }}>
          {!imageError && producto.imagen ? (
            <img
              src={producto.imagen}
              className="card-img-top"
              alt={producto.nombre}
              style={{ height: '100%', objectFit: 'cover', width: '100%' }}
              onError={handleImageError}
            />
          ) : (
            <div className="d-flex align-items-center justify-content-center h-100 bg-light">
              <span className="text-muted">Sin imagen</span>
            </div>
          )}
        </div>
      </Link>

      <div className="card-body d-flex flex-column">
        {/* Hacemos clickeable el título también */}
        <Link to={`/item/${producto.id}`} state={producto} className="text-decoration-none text-dark">
          <h5 className="card-title">{producto.nombre}</h5>
        </Link>
        
        <p className="card-text text-muted small">{producto.descripcion}</p>
        
        <div className="mt-auto">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <span className="badge bg-info text-capitalize">{producto.categoria || 'Sin categoría'}</span>
            <span className={`badge ${producto.stock > 0 ? 'bg-success' : 'bg-danger'}`}>
              {producto.stock > 0 ? `${producto.stock} en stock` : 'Agotado'}
            </span>
          </div>

          <div className="d-flex justify-content-between align-items-center">
            <h5 className="mb-0 text-primary">
              ${producto.precio.toFixed(2)}
            </h5>
            
            {/* 3. Contenedor para botones (Ver detalle y Agregar) */}
            <div>
              <Link 
                to={`/item/${producto.id}`} 
                state={producto} 
                className="btn btn-outline-secondary btn-sm me-2"
              >
                Ver
              </Link>
              
              <button
                className="btn btn-primary btn-sm"
                onClick={handleAddCart}
                disabled={producto.stock === 0}
              >
                Agregar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}