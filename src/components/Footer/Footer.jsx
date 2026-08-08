import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-col">
          <h2 className="footer-brand">Funiro.</h2>
          <p className="footer-address">
            400 University Drive Suite 200 Coral Gables, <br />
            FL 33134 USA
          </p>
        </div>

        <div className="footer-col">
          <h3>Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/shop">Shop</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Help</h3>
          <ul>
            <li><a href="#payment">Payment Options</a></li>
            <li><a href="#returns">Returns</a></li>
            <li><a href="#policies">Privacy Policies</a></li>
          </ul>
        </div>

        <div className="footer-col newsletter-col">
          <h3>Newsletter</h3>
          <form onSubmit={(e) => e.preventDefault()} className="newsletter-form">
            <input type="email" placeholder="Enter Your Email Address" required />
            <button type="submit">SUBSCRIBE</button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <p>2023 furiro. All rights reserved</p>
      </div>
    </footer>
  );
};

export default Footer;