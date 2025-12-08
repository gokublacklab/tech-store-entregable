import { useState } from 'react';

import { products } from '../data/products';

import ProductCard from '../components/ProductCard';



const Catalog = ({ addToCart }) => {

  const [searchTerm, setSearchTerm] = useState("");



  const filteredProducts = products.filter(product =>

    product.name.toLowerCase().includes(searchTerm.toLowerCase())

  );



  return (

    <div className="container">

      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Catálogo de Productos</h2>

     

      <input

        type="text"

        placeholder="🔍 Buscar productos..."

        className="search-bar"

        onChange={(e) => setSearchTerm(e.target.value)}

      />

   





      <div className="grid">

        {filteredProducts.map(product => (

          <ProductCard

            key={product.id}

            product={product}

            addToCart={addToCart}

          />

        ))}

      </div>

     

      {filteredProducts.length === 0 && <p>No se encontraron productos.</p>}

    </div>

  );

};



// LÍNEA IMPORTANTE:

export default Catalog;