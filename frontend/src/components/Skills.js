import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { 
  FaPython, FaJava, FaJs, FaNodeJs, FaDatabase, 
  FaGit, FaDocker, FaAws, FaLinux, FaCode, FaBrain,
  FaShieldAlt, FaMobile, FaCloud, FaServer, FaUsers, FaTasks
} from 'react-icons/fa';

const SkillsSection = styled.section`
  padding: 4rem 2rem;
  background: ${({ theme }) => theme.colors.backgroundSecondary};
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

const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2.5rem;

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

const SkillCategory = styled(motion.div)`
  background: ${({ theme }) => theme.colors.background};
  border-radius: 20px;
  padding: 2.5rem;
  border: 1px solid ${({ theme }) => theme.colors.border};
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
    padding: 2rem;
    
    &:hover {
      transform: translateY(-8px) scale(1.01);
    }
  }

  @media (max-width: 480px) {
    border-radius: 14px;
    padding: 1.5rem;
    
    &:hover {
      transform: translateY(-6px) scale(1.005);
    }
  }

  @media (max-width: 360px) {
    border-radius: 12px;
    padding: 1.25rem;
    
    &:hover {
      transform: translateY(-4px) scale(1.002);
    }
  }
`;

const CategoryHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

const CategoryIcon = styled.div`
  width: 55px;
  height: 55px;
  border-radius: 14px;
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.textInverse};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.6rem;
  transition: transform 0.3s ease;

  ${SkillCategory}:hover & {
    transform: scale(1.1) rotate(5deg);
  }

  @media (max-width: 768px) {
    width: 50px;
    height: 50px;
    font-size: 1.5rem;
  }

  @media (max-width: 480px) {
    width: 45px;
    height: 45px;
    font-size: 1.4rem;
  }

  @media (max-width: 360px) {
    width: 40px;
    height: 40px;
    font-size: 1.3rem;
  }
`;

const CategoryTitle = styled.h3`
  font-size: 1.4rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  font-family: ${({ theme }) => theme.fonts.accent};
  letter-spacing: 0.01em;

  @media (max-width: 768px) {
    font-size: 1.3rem;
  }

  @media (max-width: 480px) {
    font-size: 1.2rem;
  }

  @media (max-width: 360px) {
    font-size: 1.1rem;
  }
`;

const SkillsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const SkillItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border}30;

  &:last-child {
    border-bottom: none;
  }
`;

const SkillName = styled.span`
  font-size: 0.95rem;
  color: ${({ theme }) => theme.colors.text};
  font-weight: 500;
`;

const SkillLevel = styled.div`
  display: flex;
  gap: 0.25rem;
`;

const SkillDot = styled.div`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${({ theme, filled }) => filled ? theme.colors.primary : theme.colors.border};
  transition: background 0.3s ease;
`;

const SkillDescription = styled.p`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.6;
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid ${({ theme }) => theme.colors.border}30;
`;

const Skills = () => {
  const skillCategories = [
    {
      title: "Project Management",
      icon: <FaTasks />,
      description: "Methodologies and tools for delivering projects on time and within scope",
      skills: [
        { name: "Agile/Scrum", level: 4 },
        { name: "Sprint Planning", level: 4 },
        { name: "Stakeholder Management", level: 5 },
        { name: "Risk Management", level: 4 },
        { name: "Resource Planning", level: 4 },
        { name: "Budget Management", level: 4 },
        { name: "ClickUp", level: 4 }
      ]
    },
    {
      title: "Soft Skills",
      icon: <FaUsers />,
      description: "Leadership and interpersonal skills for effective collaboration",
      skills: [
        { name: "Leadership", level: 5 },
        { name: "Time Management", level: 5 },
        { name: "Adaptability", level: 5 },
        { name: "Conflict Resolution", level: 4 },
        { name: "Problem Solving", level: 5 },
        { name: "Integrity", level: 5 },
        { name: "Teamwork", level: 5 }
      ]
    },
    {
      title: "Programming Languages",
      icon: <FaCode />,
      description: "Core programming languages I use for development and problem-solving",
      skills: [
        { name: "Python", level: 5 },
        { name: "Java", level: 4 },
        { name: "JavaScript", level: 4 },
        { name: "C++", level: 3 },
        { name: "Flutter", level: 3 }
      ]
    },
    {
      title: "Machine Learning & AI",
      icon: <FaBrain />,
      description: "AI/ML technologies and data science tools",
      skills: [
        { name: "TensorFlow", level: 3 },
        { name: "Scikit-learn", level: 4 },
        { name: "Pandas", level: 4 },
        { name: "NumPy", level: 4 },
        { name: "Power BI", level: 4 },
        { name: "Tableau", level: 4 }
      ]
    },
    {
      title: "Databases & Cloud",
      icon: <FaDatabase />,
      description: "Database management and cloud computing platforms",
      skills: [
        { name: "MongoDB", level: 4 },
        { name: "MySQL", level: 3 },
        { name: "AWS", level: 3 },
        { name: "Azure", level: 3 },
        { name: "Docker", level: 3 },
        { name: "Kubernetes", level: 3 },
        { name: "Firebase", level: 3 }
      ]
    },
    {
      title: "Cybersecurity",
      icon: <FaShieldAlt />,
      description: "Security tools and network analysis",
      skills: [
        { name: "Network Security", level: 4 },
        { name: "Network Testing", level: 4 },
        { name: "Digital Forensics", level: 3 },
        { name: "Penetration Testing", level: 3 },
        { name: "Shell-Scripting", level: 4 },
        { name: "Arduino", level: 3 },
        { name: "Raspberry Pi", level: 3 },
        { name: "Security Tools", level: 4 }
      ]
    },
    {
      title: "Development Tools",
      icon: <FaGit />,
      description: "Version control and development utilities",
      skills: [
        { name: "Git", level: 4 },
        { name: "VS Code", level: 5 },
        { name: "Linux", level: 4 },
        { name: "Postman", level: 3 }
      ]
    }
  ];

  const renderSkillLevel = (level) => {
    const dots = [];
    for (let i = 1; i <= 5; i++) {
      dots.push(<SkillDot key={i} filled={i <= level} />);
    }
    return dots;
  };

  return (
    <SkillsSection id="skills">
      <Container>
        <SectionTitle
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Technical Skills
        </SectionTitle>
        
        <SectionSubtitle
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          A comprehensive set of technical skills developed through academic projects and hands-on experience
        </SectionSubtitle>

        <SkillsGrid>
          {skillCategories.map((category, index) => (
            <SkillCategory
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <CategoryHeader>
                <CategoryIcon>
                  {category.icon}
                </CategoryIcon>
                <CategoryTitle>{category.title}</CategoryTitle>
              </CategoryHeader>
              
              <SkillsList>
                {category.skills.map((skill, skillIndex) => (
                  <SkillItem key={skillIndex}>
                    <SkillName>{skill.name}</SkillName>
                    <SkillLevel>
                      {renderSkillLevel(skill.level)}
                    </SkillLevel>
                  </SkillItem>
                ))}
              </SkillsList>
              
              <SkillDescription>
                {category.description}
              </SkillDescription>
            </SkillCategory>
          ))}
        </SkillsGrid>
      </Container>
    </SkillsSection>
  );
};

export default Skills;
