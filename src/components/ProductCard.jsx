/* src/components/ProductCard.jsx */
import { Link } from 'react-router-dom';

const ProductCard = ({ product, addToCart }) => {
  return (
    <article className="product-card">
      <img src={product.image} alt={product.name} className="product-card__image" />
      <div className="product-card__content">
        <h3 className="product-card__title">{product.name}</h3>
        <p className="product-card__price">${product.price}</p>
        
        <Link to={`/producto/${product.id}`} className="button button--secondary">
          Ver Detalle
        </Link>
        
        {/* Tema 5: Manejo de eventos onClick */}
        <button 
          onClick={() => addToCart(product)} 
          className="button button--primary"
          style={{ marginTop: '10px' }}
        >
          Agregar al Carrito
        </button>
      </div>
    </article>
  );
};

export default ProductCard;