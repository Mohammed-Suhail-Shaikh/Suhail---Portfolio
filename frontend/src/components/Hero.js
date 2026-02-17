import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa';

const HeroSection = styled.section`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 6rem 2rem 2rem 2rem;
  background: ${({ theme }) => theme.colors.background};
  position: relative;
  overflow: hidden;
  z-index: 1;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(circle at 30% 70%, rgba(44, 62, 80, 0.08) 0%, transparent 50%),
                radial-gradient(circle at 70% 30%, rgba(52, 73, 94, 0.08) 0%, transparent 50%);
    z-index: -1;
  }

  @media (max-width: 768px) {
    padding: 6rem 1.5rem 2rem 1.5rem;
    text-align: center;
    min-height: auto;
  }

  @media (max-width: 480px) {
    padding: 5.5rem 1rem 2rem 1rem;
  }

  @media (max-width: 360px) {
    padding: 5rem 0.75rem 2rem 0.75rem;
  }
`;

const HeroContent = styled.div`
  max-width: 1200px;
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  position: relative;
  z-index: 2;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2.5rem;
  }

  @media (max-width: 480px) {
    gap: 2rem;
  }

  @media (max-width: 360px) {
    gap: 1.5rem;
  }
`;

const TextContent = styled.div`
  z-index: 2;
  max-width: 100%;
  overflow: hidden;
`;

const Greeting = styled(motion.h2)`
  font-size: 1.3rem;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: 1rem;
  font-weight: 500;
  font-family: ${({ theme }) => theme.fonts.secondary};
  font-style: italic;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  opacity: 1;
  display: block;
  visibility: visible;
  position: relative;
  z-index: 10;

  @media (max-width: 768px) {
    font-size: 1.2rem;
    margin-bottom: 0.75rem;
  }

  @media (max-width: 480px) {
    font-size: 1.1rem;
    margin-bottom: 0.5rem;
  }

  @media (max-width: 360px) {
    font-size: 1rem;
    margin-bottom: 0.5rem;
  }
`;

const Name = styled(motion.h1)`
  font-size: 4rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 1.5rem;
  line-height: 1.1;
  font-family: ${({ theme }) => theme.fonts.accent};
  letter-spacing: 0.02em;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
  word-wrap: break-word;
  overflow-wrap: break-word;
  hyphens: auto;

  @media (max-width: 768px) {
    font-size: 2.8rem;
    margin-bottom: 1.25rem;
  }

  @media (max-width: 480px) {
    font-size: 2.2rem;
    line-height: 1.2;
    margin-bottom: 1rem;
  }

  @media (max-width: 360px) {
    font-size: 1.8rem;
    margin-bottom: 0.75rem;
  }
`;

const Title = styled(motion.h3)`
  font-size: 2rem;
  color: ${({ theme }) => theme.colors.secondary};
  margin-bottom: 1.5rem;
  font-weight: 600;
  font-family: ${({ theme }) => theme.fonts.accent};
  letter-spacing: 0.03em;
  font-style: italic;

  @media (max-width: 768px) {
    font-size: 1.5rem;
    margin-bottom: 1.25rem;
  }

  @media (max-width: 480px) {
    font-size: 1.3rem;
    margin-bottom: 1rem;
  }

  @media (max-width: 360px) {
    font-size: 1.2rem;
    margin-bottom: 0.75rem;
  }
`;

const Description = styled(motion.p)`
  font-size: 1.2rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: 2rem;
  line-height: 1.8;
  max-width: 500px;
  font-family: ${({ theme }) => theme.fonts.secondary};
  letter-spacing: 0.01em;

  @media (max-width: 768px) {
    font-size: 1rem;
    max-width: 100%;
    margin-bottom: 1.75rem;
    line-height: 1.7;
  }

  @media (max-width: 480px) {
    font-size: 0.95rem;
    line-height: 1.6;
    margin-bottom: 1.5rem;
  }

  @media (max-width: 360px) {
    font-size: 0.9rem;
    line-height: 1.5;
    margin-bottom: 1.25rem;
  }
`;

const ContactInfo = styled(motion.div)`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 2rem;
  max-width: 100%;

  @media (max-width: 768px) {
    gap: 0.4rem;
    margin-bottom: 1.75rem;
  }

  @media (max-width: 480px) {
    gap: 0.35rem;
    margin-bottom: 1.5rem;
  }

  @media (max-width: 360px) {
    gap: 0.3rem;
    margin-bottom: 1.25rem;
  }
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  font-size: 0.95rem;
  word-wrap: break-word;
  overflow-wrap: break-word;

  @media (max-width: 768px) {
    gap: 0.4rem;
    font-size: 0.9rem;
    justify-content: center;
  }

  @media (max-width: 480px) {
    gap: 0.35rem;
    font-size: 0.85rem;
  }

  @media (max-width: 360px) {
    gap: 0.3rem;
    font-size: 0.8rem;
  }
`;

const ContactIcon = styled.span`
  color: ${({ theme }) => theme.colors.primary};
  width: 16px;
  flex-shrink: 0;

  @media (max-width: 480px) {
    width: 14px;
  }
`;

const ContactLink = styled.a`
  color: ${({ theme }) => theme.colors.textSecondary};
  text-decoration: none;
  transition: color 0.3s ease;
  word-wrap: break-word;
  overflow-wrap: break-word;
  max-width: 100%;

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const SocialLinks = styled(motion.div)`
  display: flex;
  gap: 1rem;
  justify-content: flex-start;

  @media (max-width: 768px) {
    justify-content: center;
    gap: 0.9rem;
  }

  @media (max-width: 480px) {
    gap: 0.75rem;
  }

  @media (max-width: 360px) {
    gap: 0.6rem;
  }
`;

const SocialLink = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 45px;
  height: 45px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.textInverse};
  text-decoration: none;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  font-size: 1.2rem;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    transition: left 0.5s ease;
  }

  &:hover {
    transform: translateY(-5px) scale(1.05);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.25);
    background: ${({ theme }) => theme.colors.secondary};

    &::before {
      left: 100%;
    }
  }

  @media (max-width: 480px) {
    width: 40px;
    height: 40px;
    font-size: 1rem;
  }
`;

const VisualContent = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2;

  @media (max-width: 768px) {
    order: -1;
  }
`;

const ProfileImage = styled.div`
  width: 250px;
  height: 250px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  color: ${({ theme }) => theme.colors.textInverse};
  font-weight: 700;
  position: relative;
  overflow: hidden;
  border: 4px solid ${({ theme }) => theme.colors.background};
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    border-radius: 50%;
    background: linear-gradient(45deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary});
    opacity: 0;
    transition: opacity 0.3s ease;
    z-index: -1;
  }

  &:hover {
    transform: scale(1.05);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.25);
    border-color: ${({ theme }) => theme.colors.secondary};

    &::before {
      opacity: 0.1;
    }
  }

  @media (max-width: 768px) {
    width: 220px;
    height: 220px;
    font-size: 2.8rem;
  }

  @media (max-width: 480px) {
    width: 180px;
    height: 180px;
    font-size: 2.2rem;
  }

  @media (max-width: 360px) {
    width: 160px;
    height: 160px;
    font-size: 1.8rem;
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 100% center;
    border-radius: 50%;
    transform: scale(1.2);
    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }

  &:hover img {
    transform: scale(1.25);
  }
`;

const BackgroundDecoration = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: radial-gradient(circle at 20% 80%, ${({ theme }) => theme.colors.primary}10 0%, transparent 50%),
              radial-gradient(circle at 80% 20%, ${({ theme }) => theme.colors.secondary}10 0%, transparent 50%);
  z-index: 1;
`;

const Hero = () => {
  return (
    <HeroSection id="hero">
      <BackgroundDecoration />
      <HeroContent>
        <TextContent>
          <Greeting
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Hello, I am
          </Greeting>
          
          <Name
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Mohammed Suhail Shaikh
          </Name>
          
          <Title
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Aspiring Project Manager
          </Title>
          
          <Description
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            An Engineering Management graduate with a passion for leading technical projects to success. 
            Combining strong technical skills with proven leadership experience to deliver exceptional 
            project outcomes on time and with quality results.
          </Description>

          <ContactInfo
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <ContactItem>
              <ContactIcon>📧</ContactIcon>
              <ContactLink href="mailto:mdsuhail2003@gmail.com" target="_blank" rel="noopener noreferrer">
                mdsuhail2003@gmail.com
              </ContactLink>
            </ContactItem>
            <ContactItem>
              <ContactIcon>📱</ContactIcon>
              <ContactLink href="tel:+18572448423" target="_blank" rel="noopener noreferrer">
                +1(857) 244-8423
              </ContactLink>
            </ContactItem>
            <ContactItem>
              <ContactIcon>📍</ContactIcon>
              <ContactLink href="https://maps.google.com/?q=Boston+Massachusetts+02215+USA" target="_blank" rel="noopener noreferrer">
                Boston, Massachusetts - 02215, USA
              </ContactLink>
            </ContactItem>
          </ContactInfo>

          <SocialLinks
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <SocialLink href="mailto:mdsuhail2003@gmail.com" aria-label="Email">
              <FaEnvelope />
            </SocialLink>
            <SocialLink href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FaGithub />
            </SocialLink>
            <SocialLink href="https://www.linkedin.com/in/mohammed-suhail-shaikh-6627561b6/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FaLinkedin />
            </SocialLink>
          </SocialLinks>
        </TextContent>

        <VisualContent>
          <ProfileImage
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <img 
              src="/profile-photo.png" 
              alt="Mohammed Suhail Shaikh - Professional Headshot"
              onError={(e) => {
                // Fallback to initials if image fails to load
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            <div 
              style={{
                display: 'none',
                width: '100%',
                height: '100%',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '4rem',
                fontWeight: '700',
                color: 'inherit'
              }}
            >
              MS
            </div>
          </ProfileImage>
        </VisualContent>
      </HeroContent>
    </HeroSection>
  );
};

export default Hero;
