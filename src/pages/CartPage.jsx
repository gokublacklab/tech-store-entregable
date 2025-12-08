import { Link } from 'react-router-dom';

// ⚠️ Las llaves { } son OBLIGATORIAS aquí
const CartPage = ({ cart, total, clearCart }) => {
  
  // Si no hay carrito o está vacío
  if (!cart || cart.length === 0) {
    return (
        <div className="container" style={{ textAlign: 'center', marginTop: '4rem' }}>
            <h2>Tu carrito está vacío 🛒</h2>
            <Link to="/" className="button button--primary">Ir a comprar</Link>
        </div>
    );
  }

  return (
    <div className="container">
      <h2>Tu Carrito de Compras</h2>
      <div style={{ background: 'white', padding: '2rem', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
        {cart.map(item => (
            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #eee', padding: '15px 0' }}>
                <div>
                    <strong>{item.name}</strong>
                    <p>Cantidad: {item.quantity}</p>
                </div>
                <span>${item.price * item.quantity}</span>
            </div>
        ))}
        <div style={{ marginTop: '20px', textAlign: 'right' }}>
            <h3>Total: ${total}</h3>
            <button onClick={clearCart} className="button button--secondary">Vaciar</button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;