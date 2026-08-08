import React from 'react';
import { FaSmile, FaAward, FaBoxOpen, FaStar } from 'react-icons/fa';
import './About.css';

const About = () => {
  // Testimonials / Client Comments Data
  const clientReviews = [
    {
      id: 1,
      name: 'Jessica Taylor',
      role: 'Interior Architect',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
      comment: 'Furniro has redefined minimalist luxury. The craftsmanship of their dining tables and chairs is truly exceptional.'
    },
    {
      id: 2,
      name: 'David Miller',
      role: 'Verified Buyer',
      image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200',
      comment: 'Super smooth delivery and amazing customer service. My living room looks breathtaking thanks to their collection.'
    }
  ];

  return (
    <div className="about-page">
      {/* Main Header Intro */}
      <div className="about-hero">
        <h1>About Furniro</h1>
        <p className="about-intro-text">
          Furniro is your ultimate destination for modern, minimalist, and high-quality furniture. 
          We help you create the home setup of your dreams with style, comfort, and elegance.
        </p>
      </div>

      {/* Experience & Statistics Section */}
      <div className="about-stats-container">
        <div className="stat-card">
          <FaAward className="stat-icon" />
          <h3>10+ Years</h3>
          <p>Of Excellence in Furniture Craftsmanship</p>
        </div>
        <div className="stat-card">
          <FaSmile className="stat-icon" />
          <h3>15,000+</h3>
          <p>Happy & Satisfied Customers Globally</p>
        </div>
        <div className="stat-card">
          <FaBoxOpen className="stat-icon" />
          <h3>500+</h3>
          <p>Unique Minimalist Product Designs</p>
        </div>
      </div>

      {/* Client Feedback Section */}
      <div className="about-testimonials">
        <h2>What Our Clients Say</h2>
        <p className="testimonials-subtext">Real stories and feedback from people who transformed their spaces with us</p>
        
        <div className="about-testimonials-grid">
          {clientReviews.map((client) => (
            <div key={client.id} className="about-review-card">
              <div className="review-stars">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className="star-icon" />
                ))}
              </div>
              <p className="review-comment">"{client.comment}"</p>
              <div className="review-client-info">
                <img src={client.image} alt={client.name} className="review-client-img" />
                <div>
                  <h4>{client.name}</h4>
                  <span>{client.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;