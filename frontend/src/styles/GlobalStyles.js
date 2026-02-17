import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&family=Merriweather:ital,wght@0,300;0,400;0,700;0,900;1,300;1,400;1,700;1,900&display=swap');

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
    overflow-x: hidden;
    -webkit-text-size-adjust: 100%;
    -ms-text-size-adjust: 100%;
  }

  body {
    font-family: ${({ theme }) => theme.fonts.primary};
    line-height: 1.7;
    color: ${({ theme }) => theme.colors.text};
    background-color: ${({ theme }) => theme.colors.background};
    transition: background-color ${({ theme }) => theme.transitions.theme}, 
                color ${({ theme }) => theme.transitions.theme};
    font-feature-settings: "liga" 1, "kern" 1;
    text-rendering: optimizeLegibility;
    overflow-x: hidden;
    max-width: 100vw;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  #root {
    overflow-x: hidden;
    max-width: 100vw;
    transition: background-color ${({ theme }) => theme.transitions.theme};
  }

  .App {
    overflow-x: hidden;
    max-width: 100vw;
    transition: background-color ${({ theme }) => theme.transitions.theme};
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: ${({ theme }) => theme.fonts.accent};
    font-weight: 600;
    letter-spacing: 0.02em;
    line-height: 1.3;
    word-wrap: break-word;
    overflow-wrap: break-word;
    hyphens: auto;
    transition: color ${({ theme }) => theme.transitions.theme};
  }

  h1 {
    font-size: 3.5rem;
    font-weight: 700;
    letter-spacing: 0.03em;
  }

  h2 {
    font-size: 2.8rem;
    font-weight: 600;
    letter-spacing: 0.02em;
  }

  h3 {
    font-size: 2.2rem;
    font-weight: 600;
  }

  p {
    font-family: ${({ theme }) => theme.fonts.secondary};
    font-size: 1.1rem;
    line-height: 1.8;
    letter-spacing: 0.01em;
    word-wrap: break-word;
    overflow-wrap: break-word;
    hyphens: auto;
    transition: color ${({ theme }) => theme.transitions.theme};
  }

  a {
    text-decoration: none;
    color: inherit;
    font-family: ${({ theme }) => theme.fonts.secondary};
    transition: all ${({ theme }) => theme.transitions.smooth};
    word-wrap: break-word;
    overflow-wrap: break-word;
  }

  ul {
    list-style: none;
  }

  button {
    border: none;
    background: none;
    cursor: pointer;
    font-family: inherit;
  }

  /* Enhanced Scrollbar Styling */
  ::-webkit-scrollbar {
    width: 10px;
  }

  ::-webkit-scrollbar-track {
    background: ${({ theme }) => theme.colors.backgroundSecondary};
    border-radius: 5px;
  }

  ::-webkit-scrollbar-thumb {
    background: linear-gradient(180deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary});
    border-radius: 5px;
    border: 2px solid ${({ theme }) => theme.colors.backgroundSecondary};
  }

  ::-webkit-scrollbar-thumb:hover {
    background: linear-gradient(180deg, ${({ theme }) => theme.colors.secondary}, ${({ theme }) => theme.colors.primary});
  }

  /* Enhanced Selection Styling */
  ::selection {
    background: ${({ theme }) => theme.colors.primary}20;
    color: ${({ theme }) => theme.colors.text};
  }

  ::-moz-selection {
    background: ${({ theme }) => theme.colors.primary}20;
    color: ${({ theme }) => theme.colors.text};
  }

  /* Focus Styles for Accessibility */
  *:focus {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 2px;
  }

  /* Smooth Transitions for All Elements */
  * {
    transition: color ${({ theme }) => theme.transitions.smooth}, 
                background-color ${({ theme }) => theme.transitions.smooth},
                border-color ${({ theme }) => theme.transitions.smooth},
                box-shadow ${({ theme }) => theme.transitions.smooth};
  }

  /* Enhanced Theme Switching Transitions */
  * {
    transition-property: color, background-color, border-color, box-shadow, text-shadow, fill, stroke;
    transition-timing-function: cubic-bezier(0.25, 0.46, 0.45, 0.94);
    transition-duration: 0.5s;
  }

  /* Ensure smooth theme switching for the entire document */
  html {
    transition: background-color ${({ theme }) => theme.transitions.theme};
  }

  img {
    max-width: 100%;
    height: auto;
  }

  .container {
    max-width: ${({ theme }) => theme.breakpoints.desktop};
    margin: 0 auto;
    padding: 0 ${({ theme }) => theme.spacing.lg};
  }

  .section-title {
    font-size: 2.8rem;
    font-weight: 700;
    text-align: center;
    margin-bottom: ${({ theme }) => theme.spacing.xl};
    color: ${({ theme }) => theme.colors.text};
    position: relative;
    font-family: ${({ theme }) => theme.fonts.accent};
    letter-spacing: 0.03em;

    &::after {
      content: '';
      position: absolute;
      bottom: -15px;
      left: 50%;
      transform: translateX(-50%);
      width: 80px;
      height: 3px;
      background: ${({ theme }) => theme.colors.primary};
      border-radius: 2px;
    }
  }

  section {
    max-width: 100vw;
    overflow: hidden;
    scroll-margin-top: 120px; /* Increased to prevent sections from hiding under navbar */
    transition: background-color ${({ theme }) => theme.transitions.theme};
  }

  .btn {
    padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.lg};
    border: none;
    border-radius: 8px;
    font-weight: 600;
    text-decoration: none;
    display: inline-block;
    transition: all ${({ theme }) => theme.transitions.smooth};
    cursor: pointer;
    font-size: 1rem;
    font-family: ${({ theme }) => theme.fonts.secondary};
    letter-spacing: 0.02em;

    &.btn-primary {
      background: ${({ theme }) => theme.colors.primary};
      color: ${({ theme }) => theme.colors.textInverse};

      &:hover {
        background: ${({ theme }) => theme.colors.secondary};
        transform: translateY(-2px);
        box-shadow: ${({ theme }) => theme.shadows.large};
      }
    }

    &.btn-secondary {
      background: transparent;
      color: ${({ theme }) => theme.colors.primary};
      border: 2px solid ${({ theme }) => theme.colors.primary};

      &:hover {
        background: ${({ theme }) => theme.colors.primary};
        color: ${({ theme }) => theme.colors.textInverse};
        transform: translateY(-2px);
      }
    }
  }

  /* Victorian-style decorative elements */
  .victorian-divider {
    text-align: center;
    margin: 2rem 0;
    font-size: 1.5rem;
    color: ${({ theme }) => theme.colors.primary};
    opacity: 0.6;
    
    &::before {
      content: '✧ ❦ ✧';
      letter-spacing: 1rem;
    }
  }

  /* Responsive Design */
  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    .container {
      padding: 0 ${({ theme }) => theme.spacing.sm};
    }

    .section-title {
      font-size: 2.2rem;
    }

    h1 {
      font-size: 2.8rem;
    }

    h2 {
      font-size: 2.2rem;
    }

    h3 {
      font-size: 1.8rem;
    }

    p {
      font-size: 1rem;
    }

    .btn {
      padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
      font-size: 0.9rem;
    }
  }

  @media (max-width: 480px) {
    .container {
      padding: 0 ${({ theme }) => theme.spacing.xs};
    }

    .section-title {
      font-size: 1.8rem;
    }

    h1 {
      font-size: 2.2rem;
    }

    h2 {
      font-size: 1.8rem;
    }

    h3 {
      font-size: 1.5rem;
    }

    p {
      font-size: 0.95rem;
    }

    .btn {
      padding: ${({ theme }) => theme.spacing.xs} ${({ theme }) => theme.spacing.sm};
      font-size: 0.85rem;
    }
  }

  @media (max-width: 360px) {
    .container {
      padding: 0 0.5rem;
    }

    .section-title {
      font-size: 1.6rem;
    }

    h1 {
      font-size: 1.8rem;
    }

    h2 {
      font-size: 1.5rem;
    }

    h3 {
      font-size: 1.3rem;
    }

    p {
      font-size: 0.9rem;
    }
  }

  /* Animations */
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes fadeInRight {
    from {
      opacity: 0;
      transform: translateX(30px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

  @keyframes float {
    0%, 100% { 
      transform: translateY(0px); 
    }
    50% { 
      transform: translateY(-20px); 
    }
  }

  @keyframes pulse {
    0%, 100% { 
      transform: scale(1); 
      opacity: 1; 
    }
    50% { 
      transform: scale(1.1); 
      opacity: 0.7; 
    }
  }

  @keyframes shimmer {
    0% { 
      transform: translateX(-100%); 
    }
    100% { 
      transform: translateX(100%); 
    }
  }
`;
