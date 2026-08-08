import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiChevronRight, FiFacebook, FiLinkedin, FiTwitter, FiHeart } from 'react-icons/fi';
import './ProductDetail.css';

const ProductDetail = ({ onAddToCart }) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('L');
  const [selectedColor, setSelectedColor] = useState('#816dff');
  const [activeImage, setActiveImage] = useState('https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80');

  const product = {
    id: 'asgaard-sofa',
    name: 'Asgaard sofa',
    price: 250000,
    rating: 5,
    reviewsCount: 5,
    description: 'Setting the bar as one of the loudest speakers in its class, the Kilburn is a compact, stout-hearted hero with a well-balanced audio which boasts a clear midrange and extended highs.',
  };

  const handleAddToCart = () => {
    onAddToCart({
      ...product,
      quantity,
      selectedSize,
      selectedColor,
      image: activeImage
    });
  };

  return (
    <div className="product-detail-page">
      {/* Breadcrumb Header */}
      <div className="breadcrumb-bar">
        <div className="breadcrumb-container">
          <Link to="/">Home</Link> <FiChevronRight />
          <Link to="/shop">Shop</Link> <FiChevronRight />
          <span className="divider-line">|</span>
          <span className="current-product-name">{product.name}</span>
        </div>
      </div>

      {/* Main Product Section */}
      <div className="product-main-container">
        {/* Thumbnails */}
        <div className="product-thumbnails">
          {[
            'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=300&q=80',
            'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=300&q=80',
            'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=300&q=80',
            'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=300&q=80'
          ].map((img, index) => (
            <img 
              key={index} 
              src={img} 
              alt="thumb" 
              onClick={() => setActiveImage(img)}
              className={activeImage === img ? 'active-thumb' : ''}
            />
          ))}
        </div>

        {/* Featured Large Image */}
        <div className="product-preview-image">
          <img src={activeImage} alt={product.name} />
        </div>

        {/* Product Details & Actions */}
        <div className="product-details-content">
          <h1>{product.name}</h1>
          <h2 className="product-price">Rs. {product.price.toLocaleString()}.00</h2>
          
          <div className="rating-row">
            <div className="stars">★★★★★</div>
            <span className="review-count">| {product.reviewsCount} Customer Review</span>
          </div>

          <p className="product-desc-text">{product.description}</p>

          {/* Size Selector */}
          <div className="selection-group">
            <label>Size</label>
            <div className="size-options">
              {['L', 'XL', 'XS'].map(size => (
                <button 
                  key={size} 
                  className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Color Selector */}
          <div className="selection-group">
            <label>Color</label>
            <div className="color-options">
              {['#816dff', '#000000', '#b8860b'].map(color => (
                <span 
                  key={color} 
                  style={{ backgroundColor: color }}
                  className={`color-circle ${selectedColor === color ? 'active' : ''}`}
                  onClick={() => setSelectedColor(color)}
                ></span>
              ))}
            </div>
          </div>

          {/* Quantity & Cart Actions */}
          <div className="action-button-row">
            <div className="quantity-selector">
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(q => q + 1)}>+</button>
            </div>
            <button className="add-to-cart-main-btn" onClick={handleAddToCart}>
              Add To Cart
            </button>
          </div>

          <hr className="product-divider" />

          {/* Meta Info */}
          <div className="product-meta-info">
            <p><span>SKU</span> : SS001</p>
            <p><span>Category</span> : Sofas</p>
            <p><span>Tags</span> : Sofa, Chair, Home, Shop</p>
            <div className="share-row">
              <span>Share</span> : 
              <a href="#facebook"><FiFacebook /></a>
              <a href="#linkedin"><FiLinkedin /></a>
              <a href="#twitter"><FiTwitter /></a>
              <a href="#like"><FiHeart /></a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;