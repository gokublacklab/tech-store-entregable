import { Link } from 'react-router-dom';

const Navbar = ({ cartCount }) => {
  return (
    <nav className="navbar">
      {/* Logo que lleva al inicio */}
      <Link to="/" className="navbar__logo">TechStore</Link>
      
      <div className="navbar__links">
        <Link to="/" className="navbar__link">Catálogo</Link>
        {/* El enlace al carrito muestra el número de items */}
        <Link to="/carrito" className="navbar__link">
            🛒 Carrito ({cartCount})
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;