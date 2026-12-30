import React, { useState } from 'react';
import logo from '../../assets/logo.png';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Book Appointment', href: '#book', isBtn: true }
  ];

  const handleScroll = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="cyber-navbar">
      <div className="nav-container">
        {/* Logo Section */}
        <a href="#home" onClick={(e) => handleScroll(e, '#home')} className="nav-logo-link">
          <img src={logo} alt="Salon Logo" className="nav-logo" />
        </a>

        {/* Desktop Menu */}
        <ul className="nav-links-desktop">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a 
                href={link.href} 
                onClick={(e) => handleScroll(e, link.href)}
                className={link.isBtn ? 'nav-btn-neon' : 'nav-link-cyber'}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button className="mobile-menu-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <div className={`nav-links-mobile ${isOpen ? 'active' : ''}`}>
        {navLinks.map((link) => (
          <a 
            key={link.name}
            href={link.href} 
            onClick={(e) => handleScroll(e, link.href)}
            className={link.isBtn ? 'nav-btn-neon-mobile' : 'nav-link-cyber-mobile'}
          >
            {link.name}
          </a>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
