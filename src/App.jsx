import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';

import Catalog from './pages/Catalog';

import ProductPage from './pages/ProductPage';

import CartPage from './pages/CartPage';

import { useCart } from './hooks/useCart';



function App() {

  // Custom Hook "Cerebro"

  const { cart, addToCart, clearCart, total } = useCart();



  // Calculamos cuántos items hay para el numerito del carrito

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);



  return (

    <BrowserRouter>

      {/* El Navbar aparece en todas las páginas */}

      <Navbar cartCount={totalItems} />

     

      {/* Definir qué página se ve según la URL */}

      <Routes>

        <Route path="/" element={<Catalog addToCart={addToCart} />} />

        <Route path="/producto/:id" element={<ProductPage addToCart={addToCart} />} />

        <Route path="/carrito" element={<CartPage cart={cart} total={total} clearCart={clearCart} />} />

      </Routes>

    </BrowserRouter>

  );

}



export default App; 