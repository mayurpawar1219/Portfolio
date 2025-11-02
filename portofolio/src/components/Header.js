import React, { useState, useEffect } from 'react';

const Header = () => {
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { id: 'home', icon: 'fa-regular fa-house', text: 'Home' },
    { id: 'about', icon: 'fa-regular fa-address-card', text: 'About' },
    { id: 'project', icon: 'fa-regular fa-folder-open', text: 'Projects' },
    { id: 'services', icon: 'fa-solid fa-code', text: 'services' },
    { id: 'contact', icon: 'fa-regular fa-envelope', text: 'Contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 100;
      const sections = document.querySelectorAll('section[id]');
      
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        
        if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
          setActiveSection(section.id);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (e, sectionId) => {
    e.preventDefault();
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
      window.scrollTo({
        top: targetSection.offsetTop - 80,
        behavior: 'smooth'
      });
      setActiveSection(sectionId);
    }
  };

  return (
    <header className="header-list">
      <div className="div-list">
        <ul className="ul-list">
          {navLinks.map(link => (
            <li key={link.id} className={activeSection === link.id ? 'active' : ''}>
              <i className={link.icon}></i>
              <a href={`#${link.id}`} onClick={(e) => handleClick(e, link.id)}>
                {link.text}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
};

export default Header;

