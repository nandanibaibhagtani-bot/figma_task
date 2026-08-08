import React from 'react';
import './Inspiration.css';

const Inspiration = () => {
  return (
    <div className="inspiration-page">
      <section className="inspiration-section">
        <div className="inspiration-content">
          <h2>50+ Beautiful rooms inspiration</h2>
          <p>Our designer already made a lot of beautiful prototype of rooms that inspire you.</p>
          <button className="explore-btn">Explore More</button>
        </div>
        <div className="inspiration-slider">
          <div className="inspiration-slide-card active">
            <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80" alt="Bed Room" />
            <div className="slide-badge">
              <span>01 — Bed Room</span>
              <h3>Inner Peace</h3>
            </div>
          </div>
          <div className="inspiration-slide-card next">
            <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80" alt="Dining Room" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Inspiration;