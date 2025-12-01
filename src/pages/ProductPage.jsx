import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';

const ProductPage = ({ addToCart }) => {
  const { id } = useParams(); // Obtiene el ID de la URL (ej: /producto/1)
  
  // Busca el producto en la base de datos
  const product = products.find(p => p.id === parseInt(id));

  if (!product) return <div className="container"><h2>Producto no encontrado 😢</h2></div>;

  return (
    <div className="container" style={{ marginTop: '2rem' }}>
      <Link to="/" className="button button--secondary">← Volver al catálogo</Link>
      
      <div className="product-card" style={{ marginTop: '1rem', flexDirection: 'row', flexWrap: 'wrap' }}>
        <img src={product.image} alt={product.name} style={{ maxWidth: '400px', width: '100%', objectFit: 'cover' }} />
        
        <div className="product-card__content" style={{ justifyContent: 'center' }}>
            <h1 style={{ fontSize: '2rem', marginBottom: '10px' }}>{product.name}</h1>
            <span style={{ background: '#e2e8f0', padding: '5px 10px', borderRadius: '15px', width: 'fit-content' }}>
                Categoría: {product.category}
            </span>
            <p className="product-card__price" style={{ fontSize: '2rem', margin: '20px 0' }}>
                ${product.price}
            </p>
            <p>
                Descripción: Este es un producto de alta calidad diseñado para satisfacer tus necesidades tecnológicas. 
                Incluye garantía de 2 años y soporte técnico.
            </p>
            
            <button 
                onClick={() => addToCart(product)} 
                className="button button--primary"
                style={{ marginTop: '1rem', maxWidth: '200px' }}
            >
                Añadir al Carrito
            </button>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;