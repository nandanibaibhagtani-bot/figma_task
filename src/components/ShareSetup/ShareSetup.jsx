import React from 'react';
import './ShareSetup.css';

const ShareSetup = () => {
  return (
    <section className="sharesetup-section">
      <div className="sharesetup-header">
        <p>Share your setup with</p>
        <h2>#FuniroFurniture</h2>
      </div>
      <div className="sharesetup-grid">
        <div className="col col-1">
          <img src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=600" alt="setup 1" />
          <img src="https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg?auto=compress&cs=tinysrgb&w=600" alt="setup 2" />
        </div>
        <div className="col col-2">
          <img src="https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=600" alt="setup 3" />
          <img src="https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg?auto=compress&cs=tinysrgb&w=600" alt="setup 4" />
        </div>
        <div className="col col-center">
          <img src="https://images.pexels.com/photos/1571458/pexels-photo-1571458.jpeg?auto=compress&cs=tinysrgb&w=800" alt="setup main" />
        </div>
        <div className="col col-3">
          <img src="https://images.pexels.com/photos/2082090/pexels-photo-2082090.jpeg?auto=compress&cs=tinysrgb&w=600" alt="setup 5" />
          <img src="https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=600" alt="setup 6" />
        </div>
        <div className="col col-4">
          <img src="https://images.pexels.com/photos/276583/pexels-photo-276583.jpeg?auto=compress&cs=tinysrgb&w=600" alt="setup 7" />
          <img src="https://images.pexels.com/photos/1454806/pexels-photo-1454806.jpeg?auto=compress&cs=tinysrgb&w=600" alt="setup 8" />
        </div>
      </div>
    </section>
  );
};

export default ShareSetup;