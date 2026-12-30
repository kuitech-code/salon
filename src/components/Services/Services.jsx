import React, { useState } from 'react';
import './Services.css';

const Services = () => {
  // State to switch between Loctician and Nail items like game menu tabs
  const [activeTab, setActiveTab] = useState('loctician');

  // Sorted list mapping your specified inventory items
  const locticianServices = [
    { name: 'Push back cornrows', price: 400, type: 'BASIC MOD' },
    { name: 'Retouch dread', price: 600, type: 'REPAIR' },
    { name: 'Dreadlocks', price: 600, type: 'CORE MATRIX' },
    { name: 'Sisterlocks', price: 700, type: 'CORE MATRIX' },
    { name: 'Havana braids', price: 700, type: 'EXTENDED' },
    { name: 'Box braids makeba', price: 700, type: 'EXTENDED' },
    { name: 'Knotless Braids', price: 800, type: 'EXTENDED' },
    { name: 'Fresh', price: 1500, type: 'REBOOT' },
    { name: 'Natural twist', price: 1500, type: 'REBOOT' },
    { name: 'Instillation', price: 3500, type: 'LEGENDARY' },
    { name: 'Artificial locks', price: 5000, type: 'MYTHIC' },
  ];

  const nailServices = [
    { name: 'Footbath', price: 400, type: 'MAINTENANCE' },
    { name: 'Gel polish', price: 400, type: 'CHROME POLISH' },
    { name: 'Builder gel', price: 500, type: 'ARMOR SHIELD' },
    { name: 'Stick on', price: 600, type: 'SYNTH EXTENSION' },
    { name: 'Stickon', price: 600, type: 'SYNTH EXTENSION' }, // Retained variant per list
    { name: 'Tips', price: 800, type: 'CHROME CLAW' },
  ];

  const currentServices = activeTab === 'loctician' ? locticianServices : nailServices;

  return (
    <section id="services" className="cyber-services">
      <div className="services-container">
        
        {/* Title Area */}
        <div className="services-header">
          <span className="ui-accent-text">// EQUIP YOUR VIRTUAL SELF</span>
          <h2 className="services-main-title">CYBER SHOP MENU</h2>
        </div>

        {/* Inventory Navigation Tabs */}
        <div className="shop-tabs">
          <button 
            className={`tab-btn ${activeTab === 'loctician' ? 'tab-active' : ''}`}
            onClick={() => setActiveTab('loctician')}
          >
            [01] LOCTICIAN UPGRADES
          </button>
          <button 
            className={`tab-btn ${activeTab === 'nail' ? 'tab-active' : ''}`}
            onClick={() => setActiveTab('nail')}
          >
            [02] SYNTH NAIL KITS
          </button>
        </div>

        {/* Grid Displaying Item Catalog */}
        <div className="services-grid">
          {currentServices.map((item, index) => (
            <div key={index} className="shop-card">
              <div className="shop-card-corner"></div>
              
              {/* Item Info Header */}
              <div className="shop-card-header">
                <span className="item-tier">{item.type}</span>
                <span className="item-id">#00{index + 1}</span>
              </div>

              {/* Main Content Area (Reserved space for images) */}
              <div className="item-image-placeholder">
                <div className="img-crosshair"></div>
                <span className="img-spec-text">IMAGE DATA HIDDEN</span>
              </div>

              {/* Item Footer Spec Metrics */}
              <div className="shop-card-body">
                <h3 className="item-title">{item.name}</h3>
                <div className="item-price-row">
                  <span className="price-label">CREDITS:</span>
                  <span className="price-value">{item.price} KSH</span>
                </div>
              </div>

              {/* Purchase Action Element */}
              <button className="equip-btn">
                <span className="btn-inner">ACQUIRE MOD</span>
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;
