import React from 'react';
import { ShieldAlert, Cpu, ArrowUp } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  // Action calculation to glide seamlessly back to top block element
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="cyber-footer">
      {/* Decorative Neon Framing Grid Separator Line */}
      <div className="footer-border-line"></div>

      <div className="footer-container">
        
        {/* Row 1: System Diagnostic Hardware Data */}
        <div className="footer-top-row">
          <div className="system-status-block">
            <Cpu size={16} className="terminal-pulse" />
            <span className="status-metric-text">
              HOST_SERVER: <span className="text-glow-cyan">ONLINE</span> // LATENCY: <span className="text-glow-purple">22MS</span>
            </span>
          </div>
          
          <button className="back-to-top-btn" onClick={scrollToTop} title="Return to Top Index">
            <ArrowUp size={16} />
            <span className="btn-ui-label">TOP INDEX</span>
          </button>
        </div>

        {/* Row 2: Secondary Content Area */}
        <div className="footer-middle-row">
          <div className="footer-brand-info">
            <h4 className="footer-logo-text">ANNS PLACE</h4>
            <p className="footer-tagline">Premium Hair Matrix & Custom Nail Customization Terminal.</p>
          </div>
          
          <div className="security-notice">
            <ShieldAlert size={14} className="notice-icon" />
            <span className="notice-text">ALL ACCESS MODIFICATIONS ARE SECURED BY ENCRYPTION PROTOCOLS.</span>
          </div>
        </div>

        {/* Row 3: Rights Disclaimer Base Metadata Line */}
        <div className="footer-bottom-row">
          <p className="copyright-text">
            © {new Date().getFullYear()} ANNS PLACE. ALL SYSTEM RIGHTS RESERVED.
          </p>
          <p className="developer-tag">
            DESIGN_DESIGNATION // <span className="dev-name">CYBER_CORE_UI</span>
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
