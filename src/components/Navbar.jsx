import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [isHiddenOnMobileScroll, setIsHiddenOnMobileScroll] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;

    const handleScroll = () => {
      if (window.innerWidth > 768) {
        setIsHiddenOnMobileScroll(false);
        return;
      }

      const currentY = window.scrollY;
      if (currentY < 20) {
        setIsHiddenOnMobileScroll(false);
      } else if (currentY > lastY + 8) {
        setIsHiddenOnMobileScroll(true);
      } else if (currentY < lastY - 8) {
        setIsHiddenOnMobileScroll(false);
      }
      lastY = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${isHiddenOnMobileScroll ? 'navbar-hidden' : ''}`}>
      <Link to="/" className="nav-logo">Lokitha</Link>
      <ul className="nav-links">
        <li><Link to="/about">About</Link></li>
        <li><Link to="/projects">Projects</Link></li>
        <li><Link to="/certifications">Certifications</Link></li>
        <li><Link to="/internship">Internship</Link></li>
        <li><Link to="/achievements">Achievements</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;
