import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Catalog from './pages/Catalog';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import { useCart } from './hooks/useCart';

function App() {
  // 1. Aquí nace la información del carrito
  const { cart, addToCart, clearCart, total } = useCart();
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <BrowserRouter>
      <Navbar cartCount={totalItems} />
      <Routes>
        {/* Pasamos la función para comprar */}
        <Route path="/" element={<Catalog addToCart={addToCart} />} />
        
        <Route path="/producto/:id" element={<ProductPage addToCart={addToCart} />} />
        
        {/* IMPORTANTE: Pasamos "cart" y "total" para que se vean */}
        <Route path="/carrito" element={<CartPage cart={cart} total={total} clearCart={clearCart} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;