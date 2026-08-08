import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiUser, FiSearch, FiHeart, FiShoppingCart, FiMenu, FiX } from 'react-icons/fi';
import './Navbar.css';

const Navbar = ({ cartCount, onCartToggle, onAuthClick }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo updated to redirect directly to /shop */}
        <Link to="/shop" className="navbar-logo">
          <svg className="logo-svg" viewBox="0 0 50 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L2 34H11L15 22H25L21 10H12Z" fill="#B8860B"/>
            <path d="M22 10L26 22H36L40 34H49L39 2H30L22 10Z" fill="#B8860B" fillOpacity="0.8"/>
            <path d="M15 22L20 34H29L24 22H15Z" fill="#B8860B"/>
          </svg>
          <span>Furniro</span>
        </Link>

        {/* Navigation Links */}
        <ul className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <li><Link to="/" onClick={toggleMenu}>Home</Link></li>
          <li><Link to="/shop" onClick={toggleMenu}>Shop</Link></li>
          <li><Link to="/about" onClick={toggleMenu}>About</Link></li>
          <li><Link to="/contact" onClick={toggleMenu}>Contact</Link></li>
        </ul>

        {/* Action Icons */}
        <div className="nav-icons">
          <button onClick={onAuthClick} className="icon-btn" title="Account">
            <FiUser />
          </button>
          <button className="icon-btn" title="Search">
            <FiSearch />
          </button>
          <Link to="/wishlist" className="icon-btn" title="Wishlist">
            <FiHeart />
          </Link>
          <button onClick={onCartToggle} className="icon-btn cart-icon-btn" title="Cart">
            <FiShoppingCart />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
          <div className="hamburger" onClick={toggleMenu}>
            {isOpen ? <FiX /> : <FiMenu />}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;