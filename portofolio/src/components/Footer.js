import React from 'react';

const Footer = () => {
  const handleClick = (e, sectionId) => {
    e.preventDefault();
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
      window.scrollTo({
        top: targetSection.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <h2 className="footer-logo">Portfolio</h2>
        <ul className="footer-links">
          <li><a href="#home" onClick={(e) => handleClick(e, 'home')}>Home</a></li>
          <li><a href="#about" onClick={(e) => handleClick(e, 'about')}>About</a></li>
          <li><a href="#project" onClick={(e) => handleClick(e, 'project')}>Projects</a></li>
          <li><a href="#services" onClick={(e) => handleClick(e, 'services')}>Services</a></li>
          <li><a href="#contact" onClick={(e) => handleClick(e, 'contact')}>Contact</a></li>
        </ul>
        <div className="footer-social">
          <a href="https://github.com/mayurpawar1219" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <i className="fa-brands fa-github"></i>
          </a>
          <a href="https://linkedin.com/in/mayur-pawar-0047a2322" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <i className="fa-brands fa-linkedin"></i>
          </a>
          <a href="https://www.instagram.com/_mayurr___03?igsh=c3c4Mjd1N3EwZjM3" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <i className="fa-brands fa-instagram"></i>
          </a>
        </div>
        <p className="footer-copy">&copy; 2025 Portfolio. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;

