import React from 'react';
import styled from 'styled-components';
import { FaSun, FaMoon } from 'react-icons/fa';
import { useTheme } from '../hooks/useTheme';

const ToggleButton = styled.button`
  position: fixed;
  top: 100px;
  right: 2rem;
  width: 55px;
  height: 55px;
  border-radius: 50%;
  border: 2px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
  transition: all ${({ theme }) => theme.transitions.theme};
  z-index: 1001;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
  overflow: hidden;
  backdrop-filter: blur(10px);
  animation: subtlePulse 3s ease-in-out infinite;

  @keyframes subtlePulse {
    0%, 100% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.02);
    }
  }

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    border-radius: 50%;
    background: radial-gradient(circle at center, rgba(44, 62, 80, 0.15) 0%, transparent 70%);
    opacity: 0;
    transition: opacity ${({ theme }) => theme.transitions.theme};
    z-index: -1;
  }

  &::after {
    content: '';
    position: absolute;
    top: -2px;
    left: -2px;
    right: -2px;
    bottom: -2px;
    border-radius: 50%;
    background: linear-gradient(45deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary});
    z-index: -2;
    opacity: 0;
    transition: opacity ${({ theme }) => theme.transitions.theme};
  }

  svg {
    transition: transform ${({ theme }) => theme.transitions.theme};
  }

  &:hover {
    transform: scale(1.1) rotate(5deg);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
    border-color: ${({ theme }) => theme.colors.primary};
    background: ${({ theme }) => theme.colors.backgroundSecondary};
    animation: none;

    &::before {
      opacity: 1;
    }

    &::after {
      opacity: 0.3;
    }

    svg {
      transform: rotate(180deg) scale(1.1);
    }
  }

  &:active {
    transform: scale(0.95);
  }

  /* Desktop specific positioning */
  @media (min-width: 1024px) {
    top: 120px;
    right: 3rem;
    width: 60px;
    height: 60px;
    font-size: 1.4rem;
  }

  /* Tablet positioning */
  @media (max-width: 1023px) and (min-width: 769px) {
    top: 110px;
    right: 2.5rem;
    width: 55px;
    height: 55px;
    font-size: 1.3rem;
  }

  /* Mobile positioning */
  @media (max-width: 768px) {
    top: 90px;
    right: 1rem;
    width: 50px;
    height: 50px;
    font-size: 1.2rem;
  }

  /* Small mobile positioning */
  @media (max-width: 480px) {
    top: 85px;
    right: 0.75rem;
    width: 45px;
    height: 45px;
    font-size: 1.1rem;
  }
`;

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <ToggleButton onClick={toggleTheme} aria-label="Toggle theme">
      {theme === 'light' ? <FaMoon /> : <FaSun />}
    </ToggleButton>
  );
};

export default ThemeToggle;
