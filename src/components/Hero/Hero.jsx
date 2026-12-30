import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="cyber-hero">
      {/* Background Grid Accent */}
      <div className="cyber-grid"></div>

      {/* Main Container */}
      <div className="hero-container">
        
        {/* Header UI Overlay */}
        <div className="hero-header-ui">
          <span className="ui-tag">[ SELECT SYSTEM MODE ]</span>
          <h1 className="hero-title glitch" data-text="CHOOSE YOUR STYLE">
            CHOOSE YOUR STYLE
          </h1>
        </div>

        {/* Split Screen Sides */}
        <div className="hero-split-wrapper">
          
          {/* Side A: Dreadlocks */}
          <div className="hero-card locks-card">
            <div className="card-scanner"></div>
            <div className="card-content">
              <span className="card-id">SECTOR // 01</span>
              <h2>NEO DREADLOCKS</h2>
              <p>Cyber-woven locs. Precision parting. Tech-infused hair matrix engineering.</p>
              <button className="card-action-btn">
                <span className="btn-glitch-text">LOAD MATRIX</span>
              </button>
            </div>
          </div>

          {/* Side B: Nails */}
          <div className="hero-card nails-card">
            <div className="card-scanner"></div>
            <div className="card-content">
              <span className="card-id">SECTOR // 02</span>
              <h2>SYNTH NAILS</h2>
              <p>Holographic chrome extensions. Custom neon art. Chrome claws for the digital age.</p>
              <button className="card-action-btn">
                <span className="btn-glitch-text">INITIALIZE</span>
              </button>
            </div>
          </div>

        </div>

        {/* Footer UI Overlay */}
        <div className="hero-footer-ui">
          <div className="ui-bar"></div>
          <p className="ui-status">SYSTEM STATUS: ONLINE // SALON_V2.026</p>
        </div>

      </div>
    </section>
  );
};

export default Hero;
