/* src/pages/Catalog.jsx */
import { useState } from 'react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

// IMPORTANTE: Se recibe la propiedad con desestructuración { }
const Catalog = ({ addToCart }) => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container">
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Catálogo</h2>
      <input 
        type="text" 
        placeholder="🔍 Buscar..." 
        className="search-bar" 
        onChange={(e) => setSearchTerm(e.target.value)} 
      />

      <div className="grid">
        {filteredProducts.map(product => (
          <ProductCard 
            key={product.id} 
            product={product} 
            // IMPORTANTE: Se pasa la propiedad.
            addToCart={addToCart} 
          />
        ))}
      </div>
    </div>
  );
};

export default Catalog;