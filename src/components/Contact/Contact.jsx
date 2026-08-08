import React, { useState } from 'react';
import { FaMapMarkerAlt, FaPhoneAlt, FaClock } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you! Your message has been sent successfully.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="contact-page">
      {/* Header Banner Section */}
      <div className="contact-header">
        <h1>Get In Touch With Us</h1>
        <p>
          For More Information About Our Product & Services, Please Feel Free To Drop Us 
          An Email. Our Staff Always Be There To Help You Out! Do Not Hesitate!
        </p>
      </div>

      {/* Contact Content Container */}
      <div className="contact-container">
        {/* Left Side: Information details */}
        <div className="contact-info">
          <div className="info-item">
            <FaMapMarkerAlt className="info-icon" />
            <div>
              <h3>Address</h3>
              <p>236 5th SE Avenue, New York NY10000, United States</p>
            </div>
          </div>

          <div className="info-item">
            <FaPhoneAlt className="info-icon" />
            <div>
              <h3>Phone</h3>
              <p>Mobile: +1 (846) 555-6789</p>
              <p>Hotline: +1 (846) 555-6790</p>
            </div>
          </div>

          <div className="info-item">
            <FaClock className="info-icon" />
            <div>
              <h3>Working Time</h3>
              <p>Monday–Friday: 9:00 – 22:00</p>
              <p>Saturday–Sunday: 9:00 – 21:00</p>
            </div>
          </div>
        </div>

        {/* Right Side: Contact Form */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Your name</label>
            <input 
              type="text" 
              name="name" 
              placeholder="Abc" 
              value={formData.name} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="form-group">
            <label>Email address</label>
            <input 
              type="email" 
              name="email" 
              placeholder="Abc@def.com" 
              value={formData.email} 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="form-group">
            <label>Subject</label>
            <input 
              type="text" 
              name="subject" 
              placeholder="This is optional" 
              value={formData.subject} 
              onChange={handleChange} 
            />
          </div>

          <div className="form-group">
            <label>Message</label>
            <textarea 
              name="message" 
              rows="4" 
              placeholder="Hi! i'd like to ask about..." 
              value={formData.message} 
              onChange={handleChange} 
              required 
            />
          </div>

          <button type="submit" className="submit-btn">Submit</button>
        </form>
      </div>
    </div>
  );
};

export default Contact;