import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaCode, FaShieldAlt, FaGraduationCap, FaMobile, FaHeart, FaChartBar } from 'react-icons/fa';

const ProjectsSection = styled.section`
  padding: 4rem 2rem;
  background: ${({ theme }) => theme.colors.background};
  min-height: 100vh;
  display: flex;
  align-items: center;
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
    background: radial-gradient(circle at 20% 80%, rgba(44, 62, 80, 0.08) 0%, transparent 50%),
                radial-gradient(circle at 80% 20%, rgba(52, 73, 94, 0.08) 0%, transparent 50%);
    z-index: -1;
  }

  @media (max-width: 768px) {
    padding: 3rem 1.5rem;
    min-height: auto;
  }

  @media (max-width: 480px) {
    padding: 2.5rem 1rem;
  }

  @media (max-width: 360px) {
    padding: 2rem 0.75rem;
  }
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
  position: relative;
  z-index: 2;
`;

const SectionTitle = styled(motion.h2)`
  font-size: 2.8rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  text-align: center;
  margin-bottom: 1rem;
  font-family: ${({ theme }) => theme.fonts.accent};
  letter-spacing: 0.03em;

  @media (max-width: 768px) {
    font-size: 2.2rem;
    margin-bottom: 0.75rem;
  }

  @media (max-width: 480px) {
    font-size: 1.8rem;
    margin-bottom: 0.5rem;
  }

  @media (max-width: 360px) {
    font-size: 1.6rem;
    margin-bottom: 0.5rem;
  }
`;

const SectionSubtitle = styled(motion.p)`
  font-size: 1.2rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  text-align: center;
  margin-bottom: 4rem;
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
  font-family: ${({ theme }) => theme.fonts.secondary};
  font-style: italic;
  letter-spacing: 0.02em;
  line-height: 1.8;

  @media (max-width: 768px) {
    font-size: 1.1rem;
    margin-bottom: 3rem;
    line-height: 1.7;
  }

  @media (max-width: 480px) {
    font-size: 1rem;
    margin-bottom: 2.5rem;
    line-height: 1.6;
  }

  @media (max-width: 360px) {
    font-size: 0.95rem;
    margin-bottom: 2rem;
    line-height: 1.5;
  }
`;

const FilterButtons = styled(motion.div)`
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  margin-bottom: 4rem;
  flex-wrap: wrap;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: -1rem;
    left: 50%;
    transform: translateX(-50%);
    width: 200px;
    height: 1px;
    background: linear-gradient(90deg, transparent, ${({ theme }) => theme.colors.border}, transparent);
  }

  @media (max-width: 768px) {
    gap: 1rem;
    margin-bottom: 3rem;
    
    &::before {
      width: 150px;
    }
  }

  @media (max-width: 480px) {
    gap: 0.75rem;
    margin-bottom: 2.5rem;
    
    &::before {
      width: 120px;
    }
  }

  @media (max-width: 360px) {
    gap: 0.5rem;
    margin-bottom: 2rem;
    
    &::before {
      width: 100px;
    }
  }
`;

const FilterButton = styled.button`
  padding: 0.875rem 1.75rem;
  border: 2px solid ${({ theme, active }) => active ? theme.colors.primary : theme.colors.border};
  background: ${({ theme, active }) => active ? theme.colors.primary : 'transparent'};
  color: ${({ theme, active }) => active ? theme.colors.textInverse : theme.colors.text};
  border-radius: 30px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.95rem;
  transition: all 0.3s ease;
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

  &:hover::before {
    left: 100%;
  }

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    background: ${({ theme, active }) => active ? theme.colors.primary : theme.colors.primary}15;
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  }

  @media (max-width: 768px) {
    padding: 0.75rem 1.25rem;
    font-size: 0.9rem;
  }

  @media (max-width: 480px) {
    padding: 0.625rem 1rem;
    font-size: 0.85rem;
  }

  @media (max-width: 360px) {
    padding: 0.5rem 0.875rem;
    font-size: 0.8rem;
  }
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));
  gap: 2.5rem;
  align-items: stretch;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  @media (max-width: 480px) {
    gap: 1.5rem;
  }

  @media (max-width: 360px) {
    gap: 1.25rem;
  }
`;

const ProjectCard = styled(motion.div)`
  background: ${({ theme }) => theme.colors.backgroundSecondary};
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.border};
  display: flex;
  flex-direction: column;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary});
    transform: scaleX(0);
    transition: transform 0.3s ease;
  }

  &:hover::before {
    transform: scaleX(1);
  }

  &:hover {
    transform: translateY(-12px) scale(1.02);
    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
    border-color: ${({ theme }) => theme.colors.primary}40;
  }

  @media (max-width: 768px) {
    border-radius: 16px;
    
    &:hover {
      transform: translateY(-8px) scale(1.01);
    }
  }

  @media (max-width: 480px) {
    border-radius: 14px;
    
    &:hover {
      transform: translateY(-6px) scale(1.005);
    }
  }
`;

const ProjectImage = styled.div`
  height: 220px;
  background: linear-gradient(135deg, ${({ theme }) => theme.colors.primary}15, ${({ theme }) => theme.colors.secondary}15);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3.5rem;
  color: ${({ theme }) => theme.colors.primary};
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(45deg, transparent 30%, rgba(255, 255, 255, 0.1) 50%, transparent 70%);
    transform: translateX(-100%);
    transition: transform 0.6s ease;
  }

  &:hover::before {
    transform: translateX(100%);
  }

  @media (max-width: 768px) {
    height: 200px;
    font-size: 3rem;
  }

  @media (max-width: 480px) {
    height: 180px;
    font-size: 2.5rem;
  }

  @media (max-width: 360px) {
    height: 160px;
    font-size: 2.2rem;
  }
`;

const ProjectContent = styled.div`
  padding: 2rem;
  flex: 1;
  display: flex;
  flex-direction: column;

  @media (max-width: 768px) {
    padding: 1.5rem;
  }

  @media (max-width: 480px) {
    padding: 1.25rem;
  }

  @media (max-width: 360px) {
    padding: 1rem;
  }
`;

const ProjectTitle = styled.h3`
  font-size: 1.4rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 0.75rem;
  font-family: ${({ theme }) => theme.fonts.accent};
  letter-spacing: 0.01em;

  @media (max-width: 768px) {
    font-size: 1.3rem;
    margin-bottom: 0.5rem;
  }

  @media (max-width: 480px) {
    font-size: 1.2rem;
    margin-bottom: 0.5rem;
  }

  @media (max-width: 360px) {
    font-size: 1.1rem;
    margin-bottom: 0.5rem;
  }
`;

const ProjectDescription = styled.p`
  font-size: 1rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.7;
  margin-bottom: 1.25rem;
  font-family: ${({ theme }) => theme.fonts.secondary};
  letter-spacing: 0.01em;
  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;

  @media (max-width: 768px) {
    font-size: 0.95rem;
    line-height: 1.6;
    margin-bottom: 1rem;
  }

  @media (max-width: 480px) {
    font-size: 0.9rem;
    line-height: 1.6;
    margin-bottom: 0.875rem;
  }

  @media (max-width: 360px) {
    font-size: 0.85rem;
    line-height: 1.5;
    margin-bottom: 0.75rem;
  }
`;

const ProjectYear = styled.div`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.primary};
  font-weight: 600;
  margin-bottom: 1.25rem;
  display: inline-block;
  padding: 0.25rem 0.75rem;
  background: ${({ theme }) => theme.colors.primary}15;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.colors.primary}30;
  align-self: flex-start;
  width: fit-content;

  @media (max-width: 768px) {
    font-size: 0.85rem;
    margin-bottom: 1rem;
    padding: 0.2rem 0.6rem;
  }

  @media (max-width: 480px) {
    font-size: 0.8rem;
    margin-bottom: 0.875rem;
    padding: 0.175rem 0.5rem;
  }

  @media (max-width: 360px) {
    font-size: 0.75rem;
    margin-bottom: 0.75rem;
    padding: 0.15rem 0.45rem;
  }
`;

const ProjectTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 1.75rem;
  margin-top: auto;

  @media (max-width: 768px) {
    gap: 0.6rem;
    margin-bottom: 1.5rem;
  }

  @media (max-width: 480px) {
    gap: 0.5rem;
    margin-bottom: 1.25rem;
  }

  @media (max-width: 360px) {
    gap: 0.4rem;
    margin-bottom: 1rem;
  }
`;

const ProjectTag = styled.span`
  background: ${({ theme }) => theme.colors.primary}12;
  color: ${({ theme }) => theme.colors.primary};
  padding: 0.375rem 0.875rem;
  border-radius: 18px;
  font-size: 0.85rem;
  font-weight: 600;
  border: 1px solid ${({ theme }) => theme.colors.primary}25;
  transition: all 0.3s ease;
  cursor: default;

  &:hover {
    background: ${({ theme }) => theme.colors.primary}20;
    border-color: ${({ theme }) => theme.colors.primary}40;
    transform: translateY(-1px);
  }

  @media (max-width: 768px) {
    padding: 0.3rem 0.75rem;
    font-size: 0.8rem;
    border-radius: 16px;
  }

  @media (max-width: 480px) {
    padding: 0.25rem 0.625rem;
    font-size: 0.75rem;
    border-radius: 14px;
  }

  @media (max-width: 360px) {
    padding: 0.2rem 0.5rem;
    font-size: 0.7rem;
    border-radius: 12px;
  }
`;

const ProjectLinks = styled.div`
  display: flex;
  gap: 1.25rem;

  @media (max-width: 768px) {
    gap: 1rem;
  }

  @media (max-width: 480px) {
    gap: 0.875rem;
  }

  @media (max-width: 360px) {
    gap: 0.75rem;
  }
`;

const ProjectLink = styled.a`
  display: flex;
  align-items: center;
  gap: 0.625rem;
  padding: 0.75rem 1.25rem;
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.textInverse};
  text-decoration: none;
  border-radius: 12px;
  font-size: 0.95rem;
  font-weight: 600;
  transition: all 0.3s ease;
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

  &:hover::before {
    left: 100%;
  }

  &:hover {
    background: ${({ theme }) => theme.colors.secondary};
    transform: translateY(-3px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
  }

  @media (max-width: 768px) {
    padding: 0.625rem 1rem;
    font-size: 0.9rem;
    gap: 0.5rem;
    
    &:hover {
      transform: translateY(-2px);
    }
  }

  @media (max-width: 480px) {
    padding: 0.5rem 0.875rem;
    font-size: 0.85rem;
    gap: 0.4rem;
    
    &:hover {
      transform: translateY(-1px);
    }
  }

  @media (max-width: 360px) {
    padding: 0.45rem 0.75rem;
    font-size: 0.8rem;
    gap: 0.35rem;
    
    &:hover {
      transform: translateY(-1px);
    }
  }
`;

const SocialImpactSection = styled(motion.section)`
  padding: 6rem 2rem;
  background: ${({ theme }) => theme.colors.backgroundSecondary};
  margin-top: 6rem;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(circle at 80% 20%, ${({ theme }) => theme.colors.primary}08 0%, transparent 50%),
                radial-gradient(circle at 20% 80%, ${({ theme }) => theme.colors.secondary}08 0%, transparent 50%);
    z-index: 1;
  }

  @media (max-width: 768px) {
    padding: 5rem 1.5rem;
    margin-top: 4rem;
  }

  @media (max-width: 480px) {
    padding: 4rem 1rem;
    margin-top: 3rem;
  }

  @media (max-width: 360px) {
    padding: 3rem 0.75rem;
    margin-top: 2rem;
  }
`;

const SocialImpactTitle = styled(motion.h2)`
  font-size: 2.8rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  text-align: center;
  margin-bottom: 1rem;
  font-family: ${({ theme }) => theme.fonts.accent};
  letter-spacing: 0.03em;
  position: relative;
  z-index: 2;

  @media (max-width: 768px) {
    font-size: 2.2rem;
    margin-bottom: 0.75rem;
  }

  @media (max-width: 480px) {
    font-size: 1.8rem;
    margin-bottom: 0.5rem;
  }

  @media (max-width: 360px) {
    font-size: 1.6rem;
    margin-bottom: 0.5rem;
  }
`;

const SocialImpactSubtitle = styled(motion.p)`
  font-size: 1.2rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  text-align: center;
  margin-bottom: 4rem;
  max-width: 700px;
  margin-left: auto;
  margin-right: auto;
  font-family: ${({ theme }) => theme.fonts.secondary};
  font-style: italic;
  letter-spacing: 0.02em;
  line-height: 1.8;
  position: relative;
  z-index: 2;

  @media (max-width: 768px) {
    font-size: 1.1rem;
    margin-bottom: 3rem;
    line-height: 1.7;
  }

  @media (max-width: 480px) {
    font-size: 1rem;
    margin-bottom: 2.5rem;
    line-height: 1.6;
  }

  @media (max-width: 360px) {
    font-size: 0.95rem;
    margin-bottom: 2rem;
    line-height: 1.5;
  }
`;

const SocialImpactGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(380px, 1fr));
  gap: 2.5rem;
  position: relative;
  z-index: 2;
  align-items: start;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  @media (max-width: 480px) {
    gap: 1.5rem;
  }

  @media (max-width: 360px) {
    gap: 1.25rem;
  }
`;

const SocialImpactCard = styled(motion.div)`
  background: ${({ theme }) => theme.colors.background};
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.border};
  display: flex;
  align-items: center;
  gap: 2rem;
  padding: 2rem;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.secondary});
    transform: scaleX(0);
    transition: transform 0.3s ease;
  }

  &:hover::before {
    transform: scaleX(1);
  }

  &:hover {
    transform: translateY(-12px) scale(1.02);
    box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
    border-color: ${({ theme }) => theme.colors.primary}40;
  }

  @media (max-width: 768px) {
    border-radius: 16px;
    gap: 1.5rem;
    padding: 1.5rem;
    
    &:hover {
      transform: translateY(-8px) scale(1.01);
    }
  }

  @media (max-width: 480px) {
    border-radius: 14px;
    gap: 1.25rem;
    padding: 1.25rem;
    
    &:hover {
      transform: translateY(-6px) scale(1.005);
    }
  }

  @media (max-width: 360px) {
    border-radius: 12px;
    gap: 1rem;
    padding: 1rem;
    
    &:hover {
      transform: translateY(-4px) scale(1.002);
    }
  }
`;

const SocialImpactIcon = styled.div`
  font-size: 3.5rem;
  color: ${({ theme }) => theme.colors.primary};
  flex-shrink: 0;
  transition: transform 0.3s ease;

  ${SocialImpactCard}:hover & {
    transform: scale(1.1) rotate(5deg);
  }

  @media (max-width: 768px) {
    font-size: 3rem;
  }

  @media (max-width: 480px) {
    font-size: 2.5rem;
  }

  @media (max-width: 360px) {
    font-size: 2.2rem;
  }
`;

const SocialImpactContent = styled.div`
  flex-grow: 1;
`;

const SocialImpactCardTitle = styled.h3`
  font-size: 1.4rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 0.5rem;
  font-family: ${({ theme }) => theme.fonts.accent};
  letter-spacing: 0.01em;

  @media (max-width: 768px) {
    font-size: 1.3rem;
    margin-bottom: 0.5rem;
  }

  @media (max-width: 480px) {
    font-size: 1.2rem;
    margin-bottom: 0.5rem;
  }

  @media (max-width: 360px) {
    font-size: 1.1rem;
    margin-bottom: 0.5rem;
  }
`;

const SocialImpactCardMeta = styled.div`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.primary};
  font-weight: 600;
  margin-bottom: 1rem;
  display: inline-block;
  padding: 0.25rem 0.75rem;
  background: ${({ theme }) => theme.colors.primary}15;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.colors.primary}30;
  width: fit-content;

  @media (max-width: 768px) {
    font-size: 0.85rem;
    margin-bottom: 0.875rem;
    padding: 0.2rem 0.6rem;
  }

  @media (max-width: 480px) {
    font-size: 0.8rem;
    margin-bottom: 0.75rem;
    padding: 0.175rem 0.5rem;
  }
`;

const SocialImpactCardSubtitle = styled.p`
  font-size: 0.95rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: 1rem;
  font-family: ${({ theme }) => theme.fonts.secondary};
  font-style: italic;

  @media (max-width: 768px) {
    font-size: 0.9rem;
    margin-bottom: 0.875rem;
  }

  @media (max-width: 480px) {
    font-size: 0.85rem;
    margin-bottom: 0.75rem;
  }
`;

const SocialImpactCardDescription = styled.p`
  font-size: 1rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.7;
  margin-bottom: 1.25rem;
  font-family: ${({ theme }) => theme.fonts.secondary};
  letter-spacing: 0.01em;

  @media (max-width: 768px) {
    font-size: 0.95rem;
    line-height: 1.6;
    margin-bottom: 1rem;
  }

  @media (max-width: 480px) {
    font-size: 0.9rem;
    line-height: 1.6;
    margin-bottom: 0.875rem;
  }

  @media (max-width: 360px) {
    font-size: 0.85rem;
    line-height: 1.5;
    margin-bottom: 0.75rem;
  }
`;

const SocialImpactTech = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 1.75rem;

  @media (max-width: 768px) {
    gap: 0.6rem;
    margin-bottom: 1.5rem;
  }

  @media (max-width: 480px) {
    gap: 0.5rem;
    margin-bottom: 1.25rem;
  }

  @media (max-width: 360px) {
    gap: 0.4rem;
    margin-bottom: 1rem;
  }
`;

const TechTag = styled.span`
  background: ${({ theme }) => theme.colors.primary}12;
  color: ${({ theme }) => theme.colors.primary};
  padding: 0.375rem 0.875rem;
  border-radius: 18px;
  font-size: 0.85rem;
  font-weight: 600;
  border: 1px solid ${({ theme }) => theme.colors.primary}25;
  transition: all 0.3s ease;
  cursor: default;

  &:hover {
    background: ${({ theme }) => theme.colors.primary}20;
    border-color: ${({ theme }) => theme.colors.primary}40;
    transform: translateY(-1px);
  }

  @media (max-width: 768px) {
    padding: 0.3rem 0.75rem;
    font-size: 0.8rem;
    border-radius: 16px;
  }

  @media (max-width: 480px) {
    padding: 0.25rem 0.625rem;
    font-size: 0.75rem;
    border-radius: 14px;
  }

  @media (max-width: 360px) {
    padding: 0.2rem 0.5rem;
    font-size: 0.7rem;
    border-radius: 12px;
  }
`;

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: "BLS Employment Forecast Analysis",
      description: "Evaluated forecasting accuracy of Bureau of Labor Statistics employment projections across 960 U.S. occupations using paired t-tests, ANOVA, and correlation analysis in Python. Identified a 3.3% reduction in directional bias between 2022 and 2024 cycles while revealing persistent forecasting challenges in high-experience occupations.",
      year: "2025",
      category: "ml",
      tags: ["Python", "Data Analysis", "Statistics", "BLS"],
      icon: <FaChartBar />,
      githubUrl: "#",
      liveUrl: "#"
    },
    {
      id: 2,
      title: "Netfortify - Advance Remote Network Assessment and Digital Forensics Tool",
      description: "A comprehensive network security tool for remote assessment and digital forensics. Features advanced network scanning, vulnerability assessment, and forensic analysis capabilities.",
      year: "2023",
      category: "cybersecurity",
      tags: ["Network Security", "Digital Forensics", "Python", "Cybersecurity"],
      icon: <FaShieldAlt />,
      githubUrl: "#",
      liveUrl: "#"
    },
    {
      id: 3,
      title: "MOOC Course Recommendation System",
      description: "Machine Learning-based recommendation system for value-added courses. Uses advanced algorithms to suggest personalized learning paths and course recommendations.",
      year: "2022",
      category: "ml",
      tags: ["Machine Learning", "Python", "Recommendation System", "Data Science"],
      icon: <FaGraduationCap />,
      githubUrl: "#",
      liveUrl: "#"
    },
    {
      id: 4,
      title: "AuthorsView - Web Portal for Authors and Novelists",
      description: "A comprehensive web portal for organizing and managing store data for authors and novelists. Features content management, publishing tools, and reader engagement.",
      year: "2022",
      category: "web",
      tags: ["Web Development", "React", "Node.js", "MongoDB"],
      icon: <FaCode />,
      githubUrl: "#",
      liveUrl: "#"
    },
    {
      id: 5,
      title: "Class Interim - Classroom Management App",
      description: "Mobile application for classroom management with features for attendance tracking, assignment management, and student communication.",
      year: "2021",
      category: "mobile",
      tags: ["Android", "Java", "Mobile Development", "Education"],
      icon: <FaMobile />,
      githubUrl: "#",
      liveUrl: "#"
    }
  ];

  const filters = [
    { key: 'all', label: 'All Projects' },
    { key: 'cybersecurity', label: 'Cybersecurity' },
    { key: 'ml', label: 'Machine Learning' },
    { key: 'web', label: 'Web Development' },
    { key: 'mobile', label: 'Mobile Development' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <ProjectsSection id="projects">
      <Container>
        <SectionTitle
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Academic & Personal Projects
        </SectionTitle>
        
        <SectionSubtitle
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Showcasing my technical skills through innovative projects and research work
        </SectionSubtitle>

        <FilterButtons
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {filters.map((filter) => (
            <FilterButton
              key={filter.key}
              active={activeFilter === filter.key}
              onClick={() => setActiveFilter(filter.key)}
            >
              {filter.label}
            </FilterButton>
          ))}
        </FilterButtons>

        <ProjectsGrid>
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <ProjectImage>
                {project.icon}
              </ProjectImage>
              
              <ProjectContent>
                <ProjectTitle>{project.title}</ProjectTitle>
                <ProjectYear>{project.year}</ProjectYear>
                <ProjectDescription>{project.description}</ProjectDescription>
                
                <ProjectTags>
                  {project.tags.map((tag, tagIndex) => (
                    <ProjectTag key={tagIndex}>{tag}</ProjectTag>
                  ))}
                </ProjectTags>
                
                <ProjectLinks>
                  <ProjectLink href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <FaGithub />
                    Code
                  </ProjectLink>
                  <ProjectLink href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    <FaExternalLinkAlt />
                    Demo
                  </ProjectLink>
                </ProjectLinks>
              </ProjectContent>
            </ProjectCard>
          ))}
        </ProjectsGrid>

        <SocialImpactSection
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <SocialImpactTitle>Social Impact Projects</SocialImpactTitle>
          <SocialImpactSubtitle>
            Projects focused on creating positive social change and community impact
          </SocialImpactSubtitle>
          
          <SocialImpactGrid>
            <SocialImpactCard>
              <SocialImpactIcon>
                <FaHeart />
              </SocialImpactIcon>
              <SocialImpactContent>
                <SocialImpactCardTitle>UDAAN</SocialImpactCardTitle>
                <SocialImpactCardMeta>August 2024 – July 2025</SocialImpactCardMeta>
                <SocialImpactCardSubtitle>Dharma Bharati Mission (DBM) · Mumbai, India</SocialImpactCardSubtitle>
                <SocialImpactCardDescription>
                  Led a government-backed community initiative as Project Manager at Dharma Bharati Mission (DBM), 
                  coordinating mentorship and skill-building programs for 500+ participants across multiple locations. 
                  Managed program logistics, stakeholder communication, volunteer coordination, and event execution, 
                  resulting in 45% increase in program outcomes and sustainable community impact.
                </SocialImpactCardDescription>
                <SocialImpactTech>
                  <TechTag>Project Management</TechTag>
                  <TechTag>Community Development</TechTag>
                  <TechTag>Stakeholder Coordination</TechTag>
                </SocialImpactTech>
              </SocialImpactContent>
            </SocialImpactCard>
          </SocialImpactGrid>
        </SocialImpactSection>
      </Container>
    </ProjectsSection>
  );
};

export default Projects;
