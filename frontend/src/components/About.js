import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaUniversity, FaAward, FaCalendarAlt } from 'react-icons/fa';


const AboutSection = styled.section`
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
    background: radial-gradient(circle at 20% 80%, rgba(44, 62, 80, 0.1) 0%, transparent 50%),
                radial-gradient(circle at 80% 20%, rgba(52, 73, 94, 0.1) 0%, transparent 50%);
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
    font-size: 1.8rem;
    margin-bottom: 0.75rem;
  }

  @media (max-width: 480px) {
    font-size: 1.6rem;
    margin-bottom: 0.5rem;
  }

  @media (max-width: 360px) {
    font-size: 1.4rem;
    margin-bottom: 0.5rem;
  }
`;

const SectionSubtitle = styled(motion.p)`
  font-size: 1.2rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  text-align: center;
  margin-bottom: 4rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  font-family: ${({ theme }) => theme.fonts.secondary};
  font-style: italic;
  letter-spacing: 0.02em;
  line-height: 1.8;

  @media (max-width: 768px) {
    font-size: 1rem;
    margin-bottom: 2.5rem;
    line-height: 1.6;
  }

  @media (max-width: 480px) {
    font-size: 0.9rem;
    margin-bottom: 2rem;
    line-height: 1.5;
  }

  @media (max-width: 360px) {
    font-size: 0.85rem;
    margin-bottom: 1.75rem;
    line-height: 1.4;
  }
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: start;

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

const AboutText = styled(motion.div)`
  @media (max-width: 768px) {
    order: 2;
  }
`;

const AboutDescription = styled.p`
  font-size: 1.2rem;
  line-height: 1.9;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: 2rem;
  font-family: ${({ theme }) => theme.fonts.secondary};
  letter-spacing: 0.01em;
  text-align: justify;

  @media (max-width: 768px) {
    font-size: 1rem;
    line-height: 1.7;
    margin-bottom: 1.5rem;
  }

  @media (max-width: 480px) {
    font-size: 0.9rem;
    line-height: 1.6;
    margin-bottom: 1.25rem;
  }

  @media (max-width: 360px) {
    font-size: 0.85rem;
    line-height: 1.5;
    margin-bottom: 1rem;
  }
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  margin-top: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 0.75rem;
    margin-top: 1.5rem;
  }

  @media (max-width: 480px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 0.6rem;
    margin-top: 1.25rem;
  }

  @media (max-width: 360px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 0.5rem;
    margin-top: 1rem;
  }
`;

const StatCard = styled.div`
  background: ${({ theme }) => theme.colors.background};
  padding: 1.5rem;
  border-radius: 12px;
  text-align: center;
  border: 1px solid ${({ theme }) => theme.colors.border};
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.accent});
    transform: scaleX(0);
    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);
    border-color: ${({ theme }) => theme.colors.primary};

    &::before {
      transform: scaleX(1);
    }
  }

  @media (max-width: 768px) {
    padding: 1rem;
    border-radius: 8px;
  }

  @media (max-width: 480px) {
    padding: 0.75rem;
    border-radius: 6px;
  }

  @media (max-width: 360px) {
    padding: 0.6rem;
    border-radius: 5px;
  }
`;

const StatNumber = styled.div`
  font-size: 2rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: 0.5rem;
  font-family: ${({ theme }) => theme.fonts.accent};
  letter-spacing: 0.02em;

  @media (max-width: 768px) {
    font-size: 1.5rem;
    margin-bottom: 0.4rem;
  }

  @media (max-width: 480px) {
    font-size: 1.25rem;
    margin-bottom: 0.3rem;
  }

  @media (max-width: 360px) {
    font-size: 1.1rem;
    margin-bottom: 0.25rem;
  }
`;

const StatLabel = styled.div`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  text-transform: uppercase;
  letter-spacing: 0.5px;
  font-family: ${({ theme }) => theme.fonts.secondary};
  font-weight: 500;

  @media (max-width: 768px) {
    font-size: 0.8rem;
    letter-spacing: 0.3px;
  }

  @media (max-width: 480px) {
    font-size: 0.7rem;
    letter-spacing: 0.2px;
  }

  @media (max-width: 360px) {
    font-size: 0.65rem;
    letter-spacing: 0.15px;
  }
`;

const EducationTimeline = styled(motion.div)`
  @media (max-width: 768px) {
    order: 1;
  }
`;

const ExperienceTimeline = styled(motion.div)`
  margin-top: 3rem;
  
  @media (max-width: 768px) {
    order: 1;
  }
`;

const TimelineSectionTitle = styled.h3`
  font-size: 1.8rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 2rem;
  text-align: center;
  font-family: ${({ theme }) => theme.fonts.accent};
  letter-spacing: 0.02em;
  position: relative;

  @media (max-width: 768px) {
    font-size: 1.5rem;
    margin-bottom: 1.5rem;
  }

  @media (max-width: 480px) {
    font-size: 1.3rem;
    margin-bottom: 1.25rem;
  }

  @media (max-width: 360px) {
    font-size: 1.2rem;
    margin-bottom: 1rem;
  }
`;

const TimelineItem = styled(motion.div)`
  position: relative;
  padding: 1.5rem;
  background: ${({ theme }) => theme.colors.background};
  border-radius: 12px;
  margin-bottom: 1.5rem;
  border: 1px solid ${({ theme }) => theme.colors.border};
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, ${({ theme }) => theme.colors.primary}, ${({ theme }) => theme.colors.accent});
    transform: scaleX(0);
    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  }

  &:hover {
    transform: translateX(8px);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
    border-color: ${({ theme }) => theme.colors.primary};

    &::before {
      transform: scaleX(1);
    }
  }

  @media (max-width: 768px) {
    padding: 1.25rem;
    margin-bottom: 1.25rem;
    border-radius: 8px;
  }

  @media (max-width: 480px) {
    padding: 1rem;
    margin-bottom: 1rem;
    border-radius: 6px;
  }

  @media (max-width: 360px) {
    padding: 0.875rem;
    margin-bottom: 0.875rem;
    border-radius: 5px;
  }
`;

const TimelineHeader = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 1rem;

  @media (max-width: 480px) {
    gap: 0.75rem;
    align-items: center;
  }

  @media (max-width: 360px) {
    gap: 0.5rem;
  }
`;

const TimelineIcon = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.textInverse};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  flex-shrink: 0;
  transition: transform 0.3s ease;

  ${TimelineItem}:hover & {
    transform: scale(1.1);
  }

  @media (max-width: 480px) {
    width: 35px;
    height: 35px;
    font-size: 1.1rem;
  }

  @media (max-width: 360px) {
    width: 30px;
    height: 30px;
    font-size: 1rem;
  }
`;

const TimelineContent = styled.div`
  flex: 1;
`;

const TimelineItemTitle = styled.h4`
  font-size: 1.2rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 0.5rem;
  font-family: ${({ theme }) => theme.fonts.accent};
  letter-spacing: 0.01em;

  @media (max-width: 768px) {
    font-size: 1.1rem;
    margin-bottom: 0.4rem;
  }

  @media (max-width: 480px) {
    font-size: 1rem;
    margin-bottom: 0.3rem;
  }
`;

const TimelineSubtitle = styled.p`
  font-size: 1rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: 0.5rem;
  font-family: ${({ theme }) => theme.fonts.secondary};
  font-style: italic;
  letter-spacing: 0.01em;

  @media (max-width: 768px) {
    font-size: 0.9rem;
    margin-bottom: 0.4rem;
  }

  @media (max-width: 480px) {
    font-size: 0.85rem;
    margin-bottom: 0.3rem;
  }
`;

const TimelineAffiliation = styled.p`
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-top: 0.3rem;
  font-family: ${({ theme }) => theme.fonts.secondary};
  font-style: italic;
  letter-spacing: 0.01em;

  @media (max-width: 768px) {
    font-size: 0.8rem;
    margin-top: 0.25rem;
  }

  @media (max-width: 480px) {
    font-size: 0.75rem;
    margin-top: 0.2rem;
  }
`;

const TimelineDetails = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  flex-wrap: wrap;

  @media (max-width: 480px) {
    gap: 0.75rem;
    font-size: 0.8rem;
  }

  @media (max-width: 360px) {
    gap: 0.5rem;
    font-size: 0.75rem;
  }
`;

const TimelineDetail = styled.div`
  display: flex;
  align-items: center;
  gap: 0.3rem;
  flex-wrap: nowrap;

  @media (max-width: 480px) {
    gap: 0.2rem;
    font-size: 0.8rem;
  }

  @media (max-width: 360px) {
    gap: 0.15rem;
    font-size: 0.75rem;
  }
`;

const About = () => {
  return (
    <AboutSection id="about">
      <Container>
        <SectionTitle
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          About Me
        </SectionTitle>
        
        <SectionSubtitle
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          A passionate Computer Engineering graduate aspiring to become a Project Manager, combining technical expertise with proven leadership skills
        </SectionSubtitle>

        <ContentGrid>
          <AboutText
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <AboutDescription>
              I am Mohammed Suhail Shaikh, a dedicated Engineering Management graduate student at Northeastern University, 
              with a clear vision to excel as a Project Manager. My technical foundation in Machine Learning, Web Development, 
              and Cloud Computing, combined with extensive leadership experience, positions me uniquely to deliver exceptional 
              project outcomes.
            </AboutDescription>
            
            <AboutDescription>
              Throughout my academic journey, I've held various leadership roles that have honed my project management skills. 
              I've successfully led technical teams, managed project timelines, and delivered quality results consistently. 
              My strong work ethic, combined with a CGPA of 7.85 in my Bachelor's program and 97.31% in my Diploma, 
              demonstrates my commitment to excellence and ability to meet project objectives.
            </AboutDescription>

            <AboutDescription>
              As an aspiring Project Manager, I understand that successful project delivery requires more than just technical 
              knowledge. My experience in coordinating team efforts, managing stakeholder expectations, and ensuring project 
              milestones are met on time has prepared me to take on complex project challenges. I am passionate about 
              leveraging technology to drive business value while maintaining the highest standards of quality and efficiency.
            </AboutDescription>
            
            <StatsGrid>
              <StatCard>
                <StatNumber>7.85</StatNumber>
                <StatLabel>CGPA</StatLabel>
              </StatCard>
              <StatCard>
                <StatNumber>97.31%</StatNumber>
                <StatLabel>Diploma Score</StatLabel>
              </StatCard>
              <StatCard>
                <StatNumber>4</StatNumber>
                <StatLabel>Projects Led</StatLabel>
              </StatCard>
              <StatCard>
                <StatNumber>2</StatNumber>
                <StatLabel>Internships</StatLabel>
              </StatCard>
              <StatCard>
                <StatNumber>5</StatNumber>
                <StatLabel>Leadership Roles</StatLabel>
              </StatCard>
            </StatsGrid>
          </AboutText>

          <EducationTimeline
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <TimelineSectionTitle>Education & Technical Foundation</TimelineSectionTitle>
            
            <TimelineItem
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <TimelineHeader>
                <TimelineIcon>
                  <FaGraduationCap />
                </TimelineIcon>
                <TimelineContent>
                  <TimelineItemTitle>Masters in Engineering Management</TimelineItemTitle>
                  <TimelineSubtitle>Northeastern University - College of Engineering</TimelineSubtitle>
                  {/* <TimelineAffiliation>Accredited by ABET</TimelineAffiliation> */}
                </TimelineContent>
              </TimelineHeader>
              <TimelineDetails>
                <TimelineDetail>
                  <FaCalendarAlt />
                  Expected 2027
                </TimelineDetail>
                <TimelineDetail>
                  <FaAward />
                  In Progress
                </TimelineDetail>
              </TimelineDetails>
            </TimelineItem>

            <TimelineItem
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <TimelineHeader>
                <TimelineIcon>
                  <FaGraduationCap />
                </TimelineIcon>
                <TimelineContent>
                  <TimelineItemTitle>Bachelor of Engineering in Computer Engineering</TimelineItemTitle>
                  <TimelineSubtitle>SIES Graduate School of Technology</TimelineSubtitle>
                  <TimelineAffiliation>Affiliated to Mumbai University</TimelineAffiliation>
                </TimelineContent>
              </TimelineHeader>
              <TimelineDetails>
                <TimelineDetail>
                  <FaCalendarAlt />
                  2021 - 2024
                </TimelineDetail>
                <TimelineDetail>
                  <FaAward />
                  CGPA: 7.85
                </TimelineDetail>
              </TimelineDetails>
            </TimelineItem>

            <TimelineItem
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              <TimelineHeader>
                <TimelineIcon>
                  <FaUniversity />
                </TimelineIcon>
                <TimelineContent>
                  <TimelineItemTitle>Diploma of Engineering in Information Technology</TimelineItemTitle>
                  <TimelineSubtitle>Bharati Vidyapeeth Institute of Technology</TimelineSubtitle>
                  <TimelineAffiliation>Affiliated to Maharashtra State Board of Technical Education (MSBTE)</TimelineAffiliation>
                </TimelineContent>
              </TimelineHeader>
              <TimelineDetails>
                <TimelineDetail>
                  <FaCalendarAlt />
                  2018 - 2021
                </TimelineDetail>
                <TimelineDetail>
                  <FaAward />
                  Percentage: 97.31%
                </TimelineDetail>
              </TimelineDetails>
            </TimelineItem>
          </EducationTimeline>
        </ContentGrid>
      </Container>
    </AboutSection>
  );
};

export default About;
