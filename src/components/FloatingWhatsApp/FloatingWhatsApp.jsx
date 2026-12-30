import React from 'react';
import { MessageCircle } from 'lucide-react';
import './FloatingWhatsApp.css';

const FloatingWhatsApp = () => {
  // Uses your exact inquiry string from the contact panel setup
  const whatsappLink = "https://wa.me.";

  return (
    <a 
      href={whatsappLink} 
      target="_blank" 
      rel="noopener noreferrer" 
      className="cyber-float-wa"
      aria-label="Secure WhatsApp Comms Uplink"
    >
      {/* Radar Ping Rings */}
      <div className="wa-radar-ring ring-1"></div>
      <div className="wa-radar-ring ring-2"></div>
      
      {/* Central Icon Core */}
      <div className="wa-icon-core">
        <MessageCircle size={28} className="wa-svg-icon" />
        <span className="wa-badge-pulse"></span>
      </div>

      {/* Hover UI Tooltip Text */}
      <span className="wa-hover-tooltip">COMMS_LINK_ONLINE</span>
    </a>
  );
};

export default FloatingWhatsApp;
