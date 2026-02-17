import React, { useState } from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';

const Nav = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 80px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 2rem;
  background: ${({ theme }) => theme.colors.background};
  backdrop-filter: blur(15px);
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  z-index: 1000;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.1);

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(90deg, rgba(44, 62, 80, 0.08) 0%, transparent 50%, rgba(52, 73, 94, 0.08) 100%);
    z-index: -1;
  }

  @media (max-width: 768px) {
    padding: 0 1rem;
  }
`;

const Logo = styled(Link)`
  font-size: 1.8rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primary};
  text-decoration: none;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  font-family: ${({ theme }) => theme.fonts.accent};

  &:hover {
    color: ${({ theme }) => theme.colors.secondary};
    transform: translateY(-2px);
  }
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;

  @media (max-width: 768px) {
    display: none;
  }
`;

const NavLink = styled(Link)`
  color: ${({ theme }) => theme.colors.text};
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  padding: 0.5rem 0;
  font-family: ${({ theme }) => theme.fonts.secondary};

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
    transform: translateY(-2px);
  }

  &::after {
    content: '';
    position: absolute;
    bottom: -2px;
    left: 0;
    width: 0;
    height: 2px;
    background: linear-gradient(90deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary});
    transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    border-radius: 1px;
  }

  &:hover::after {
    width: 100%;
  }
`;

const MobileMenuButton = styled.button`
  display: none;
  background: none;
  border: none;
  color: ${({ theme }) => theme.colors.text};
  font-size: 1.5rem;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  padding: 0.5rem;
  border-radius: 8px;

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
    background: ${({ theme }) => theme.colors.backgroundSecondary};
    transform: scale(1.1);
  }

  @media (max-width: 768px) {
    display: block;
  }
`;

const MobileMenu = styled.div`
  position: fixed;
  top: 80px;
  left: 0;
  right: 0;
  background: ${({ theme }) => theme.colors.background};
  backdrop-filter: blur(15px);
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  padding: 1rem;
  transform: ${({ isOpen }) => isOpen ? 'translateY(0)' : 'translateY(-100%)'};
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: 999;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);

  @media (min-width: 769px) {
    display: none;
  }
`;

const MobileNavLink = styled(Link)`
  display: block;
  color: ${({ theme }) => theme.colors.text};
  text-decoration: none;
  padding: 0.75rem 0;
  font-weight: 500;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  font-family: ${({ theme }) => theme.fonts.secondary};
  border-radius: 8px;
  padding-left: 1rem;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 0;
    background: linear-gradient(90deg, ${({ theme }) => theme.colors.primary}20, transparent);
    transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
    background: ${({ theme }) => theme.colors.backgroundSecondary};
    transform: translateX(5px);

    &::before {
      width: 100%;
    }
  }
`;

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const navbarHeight = 80; // Height of the navbar
      const elementPosition = element.offsetTop - navbarHeight - 20; // Additional 20px offset
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
    closeMobileMenu();
  };

  return (
    <>
      <Nav>
        <Logo to="/" onClick={closeMobileMenu}>
          Suhail Shaikh
        </Logo>
        
        <NavLinks>
          <NavLink as="button" onClick={() => scrollToSection('hero')}>Home</NavLink>
          <NavLink as="button" onClick={() => scrollToSection('about')}>About</NavLink>
          <NavLink as="button" onClick={() => scrollToSection('experience')}>Experience</NavLink>
          <NavLink as="button" onClick={() => scrollToSection('projects')}>Projects</NavLink>
          <NavLink as="button" onClick={() => scrollToSection('skills')}>Skills</NavLink>
          <NavLink as="button" onClick={() => scrollToSection('contact')}>Contact</NavLink>
        </NavLinks>

        <MobileMenuButton onClick={toggleMobileMenu}>
          {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
        </MobileMenuButton>
      </Nav>

      <MobileMenu isOpen={isMobileMenuOpen}>
        <MobileNavLink as="button" onClick={() => scrollToSection('hero')}>Home</MobileNavLink>
        <MobileNavLink as="button" onClick={() => scrollToSection('about')}>About</MobileNavLink>
        <MobileNavLink as="button" onClick={() => scrollToSection('experience')}>Experience</MobileNavLink>
        <MobileNavLink as="button" onClick={() => scrollToSection('projects')}>Projects</MobileNavLink>
        <MobileNavLink as="button" onClick={() => scrollToSection('skills')}>Skills</MobileNavLink>
        <MobileNavLink as="button" onClick={() => scrollToSection('contact')}>Contact</MobileNavLink>
      </MobileMenu>
    </>
  );
};

export default Navbar;
