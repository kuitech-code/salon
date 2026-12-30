import React from 'react';
import { Phone, MessageSquare, MessageCircle, Clock, MapPin } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  // Pre-formatted communication string routes per your requirements
  const smsLink = "sms:+254728882528?body=Hello%20Good%20Hope%20Hospital,%20I%20would%20like%20to%20make%20an%20inquiry.";
  const whatsappLink = "https://wa.me.";
  const callLink = "tel:+254728882528";

  return (
    <section id="book" className="cyber-contact">
      <div className="contact-container">
        
        {/* Module Title */}
        <div className="contact-header">
          <span className="terminal-prefix">// ESTABLISH COMMS LINK</span>
          <h2 className="contact-title">HQ LOCATION & CONTACT</h2>
        </div>

        {/* Dashboard Split Main Grid */}
        <div className="contact-grid">
          
          {/* Left Panel: Transmission Comms & Hours */}
          <div className="comms-panel">
            <div className="panel-corner"></div>
            
            <h3 className="panel-subtitle">COMMS TRANSMISSION</h3>
            
            {/* Interactive Comm Line Triggers */}
            <div className="comms-buttons">
              <a href={callLink} className="comm-btn btn-call">
                <Phone size={18} />
                <span>INITIALIZE VOICE CALL</span>
              </a>
              
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="comm-btn btn-wa">
                <MessageCircle size={18} />
                <span>SECURE WHATSAPP UPLINK</span>
              </a>
              
              <a href={smsLink} className="comm-btn btn-sms">
                <MessageSquare size={18} />
                <span>DISPATCH SMS TEXT</span>
              </a>
            </div>

            {/* Time Matrix Access Grid */}
            <div className="hours-matrix">
              <h4 className="hours-title">
                <Clock size={16} className="title-icon" /> TIME SYNC MATRIX
              </h4>
              <div className="matrix-row">
                <span className="matrix-day">MON - SAT</span>
                <span className="matrix-status status-open">ONLINE // 08:00 - 20:00</span>
              </div>
              <div className="matrix-row">
                <span className="matrix-day">SUNDAY</span>
                <span className="matrix-status status-restricted">APPOINTMENT OVERRIDE ONLY</span>
              </div>
            </div>
          </div>

          {/* Right Panel: Geolocation Navigation Map Window */}
          <div className="map-panel">
            <div className="map-window-header">
              <MapPin size={14} className="map-icon-pulse" />
              <span className="map-title-text">TARGET COORDINATES: ANNS PLACE HQ</span>
            </div>
            
            {/* Interactive Embedded Blueprint Map Canvas */}
            <div className="map-canvas-wrapper">
              <iframe 
                title="Salon GPS Location Canvas"
                src="https://google.com"
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="cyber-map-iframe"
              ></iframe>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
