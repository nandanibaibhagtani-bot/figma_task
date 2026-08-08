import React from 'react';
import { Link } from 'react-router-dom';
import Inspiration from '../Inspiration/Inspiration';
import ShareSetup from '../ShareSetup/ShareSetup';
import './Home.css';

const Home = () => {
  const products = [
    { id: 1, name: "Syltherine", desc: "Stylish cafe chair", price: "Rp 2.500.000", oldPrice: "Rp 3.500.000", tag: "-30%", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80" },
    { id: 2, name: "Leviosa", desc: "Stylish cafe chair", price: "Rp 2.500.000", tag: "New", image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=600&q=80" },
    { id: 3, name: "Lolito", desc: "Luxury big sofa", price: "Rp 7.000.000", oldPrice: "Rp 14.000.000", tag: "-50%", image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80" },
    { id: 4, name: "Respira", desc: "Outdoor bar table and stool", price: "Rp 500.000", tag: "New", image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80" },
    { id: 5, name: "Grifo", desc: "Night lamp", price: "Rp 1.500.000", tag: "-30%", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80" },
    { id: 6, name: "Muggo", desc: "Small mug", price: "Rp 150.000", tag: "New", image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80" },
    { id: 7, name: "Pingky", desc: "Cute bed set", price: "Rp 7.000.000", oldPrice: "Rp 14.000.000", tag: "-50%", image: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=600&q=80" },
    { id: 8, name: "Potty", desc: "Minimalist flower pot", price: "Rp 500.000", tag: "New", image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=600&q=80" },
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-card">
          <span className="hero-subtitle">New Arrival</span>
          <h1>Discover Our<br />New Collection</h1>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis.</p>
          <Link to="/shop" className="hero-btn">BUY NOW</Link>
        </div>
      </section>

      {/* Browse The Range */}
      <section className="range-section">
        <div className="section-header">
          <h2>Browse The Range</h2>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </div>
        <div className="range-grid">
          <div className="range-item">
            <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80" alt="Dining" />
            <h3>Dining</h3>
          </div>
          <div className="range-item">
            <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80" alt="Living" />
            <h3>Living</h3>
          </div>
          <div className="range-item">
            <img src="https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=600&q=80" alt="Bedroom" />
            <h3>Bedroom</h3>
          </div>
        </div>
      </section>

      {/* Our Products Grid */}
      <section className="products-section">
        <h2>Our Products</h2>
        <div className="products-grid">
          {products.map((product) => (
            <div className="product-card" key={product.id}>
              <div className="product-img-box">
                <img src={product.image} alt={product.name} />
                {product.tag && <span className={`product-badge ${product.tag === 'New' ? 'new' : 'discount'}`}>{product.tag}</span>}
                <div className="product-overlay">
                  <Link to={`/product/${product.id}`} className="overlay-btn">Add to cart</Link>
                </div>
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p>{product.desc}</p>
                <div className="product-pricing">
                  <span className="current-price">{product.price}</span>
                  {product.oldPrice && <span className="old-price">{product.oldPrice}</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="show-more-container">
          <Link to="/shop" className="show-more-btn">Show More</Link>
        </div>
      </section>

      {/* Room Inspiration Section */}
      <Inspiration />

      {/* Share Setup Gallery Section */}
      <ShareSetup />
      
    </div>
  );
};

export default Home;