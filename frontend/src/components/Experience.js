import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaBriefcase, FaUsers, FaTrophy, FaCalendarAlt, FaBuilding, FaStar } from 'react-icons/fa';

const ExperienceSection = styled.section`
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

const ExperienceTabs = styled.div`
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

const TabButton = styled.button`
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

const ExperienceContent = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }
`;

const ExperienceCard = styled(motion.div)`
  background: ${({ theme }) => theme.colors.backgroundSecondary};
  border-radius: 16px;
  padding: 2rem;
  border: 1px solid ${({ theme }) => theme.colors.border};
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
  }
`;

const ExperienceHeader = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  margin-bottom: 1.5rem;
`;

const ExperienceIcon = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 12px;
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.textInverse};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  flex-shrink: 0;
`;

const ExperienceInfo = styled.div`
  flex: 1;
`;

const ExperienceTitle = styled.h3`
  font-size: 1.2rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 0.5rem;
`;

const ExperienceCompany = styled.div`
  font-size: 1rem;
  color: ${({ theme }) => theme.colors.primary};
  font-weight: 500;
  margin-bottom: 0.5rem;
`;

const ExperiencePeriod = styled.div`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const ExperienceDescription = styled.p`
  font-size: 0.95rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  line-height: 1.6;
  margin-bottom: 1rem;
`;

const ExperienceHighlights = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
`;

const ExperienceHighlight = styled.li`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: 0.5rem;
  padding-left: 1.5rem;
  position: relative;

  &::before {
    content: '•';
    color: ${({ theme }) => theme.colors.primary};
    font-weight: bold;
    position: absolute;
    left: 0;
  }
`;

const PublicationsSection = styled(motion.div)`
  margin-top: 4rem;
`;

const PublicationsTitle = styled.h3`
  font-size: 2rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
  text-align: center;
  margin-bottom: 3rem;
`;

const PublicationsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
`;

const PublicationCard = styled(motion.div)`
  background: ${({ theme }) => theme.colors.backgroundSecondary};
  border-radius: 16px;
  padding: 1.5rem;
  border: 1px solid ${({ theme }) => theme.colors.border};
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
  }
`;

const PublicationType = styled.div`
  display: inline-block;
  background: ${({ theme, type }) => 
    type === 'patent' ? theme.colors.secondary : theme.colors.primary}20;
  color: ${({ theme, type }) => 
    type === 'patent' ? theme.colors.secondary : theme.colors.primary};
  padding: 0.25rem 0.75rem;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: 500;
  margin-bottom: 1rem;
  text-transform: uppercase;
`;

const PublicationTitle = styled.h4`
  font-size: 1.1rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 0.5rem;
  line-height: 1.4;
`;

const PublicationDetails = styled.div`
  font-size: 0.85rem;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: 0.5rem;
`;

const Experience = () => {
  const [activeTab, setActiveTab] = useState('internships');

  const internships = [
    {
      id: 1,
      title: "Project Management Intern",
      company: "Dharma Bharati Mission (DBM) – Mumbai, India",
      period: "August 2024 – July 2025",
      description: "Led the UDAAN initiative, a government-backed community program for mentorship and skill-building.",
      highlights: [
        "Coordinated mentorship and skill-building programs for 500+ participants across multiple locations",
        "Managed program logistics, stakeholder communication, volunteer coordination, and event execution",
        "Achieved 45% increase in program outcomes and sustainable community impact"
      ]
    },
    {
      id: 2,
      title: "IT Operations & Cloud Intern",
      company: "YOTTA Data Services – Mumbai, India",
      period: "May 2023 – June 2023",
      description: "Implemented and optimized cloud services (IaaS, PaaS, DaaS) for enterprise infrastructure.",
      highlights: [
        "Configured VMs, deployed containerized applications, and streamlined data workflows",
        "Enhanced infrastructure scalability by 30% and reduced deployment time by 20%",
        "Gained expertise in IaaS, PaaS & DaaS cloud services"
      ]
    },
    {
      id: 3,
      title: "Android App Development Intern",
      company: "CMPInfoTech – Mumbai, India",
      period: "May 2020 – July 2020",
      description: "Developed Android applications using Java and Android Studio.",
      highlights: [
        "Implemented custom UI designs and RESTful API integrations",
        "Provided post-deployment support through debugging and resolving client-reported issues",
        "Ensured timely delivery and enhanced app stability"
      ]
    }
  ];

  const extraCurricular = [
    {
      id: 1,
      title: "President of the Placement Committee",
      company: "Training & Placement Cell of SIES GST",
      period: "June 2023 - May 2024",
      description: "Led the placement committee responsible for coordinating student placements and career development.",
      highlights: [
        "Led a team of committee members to organize placement drives",
        "Coordinated with companies and facilitated student recruitment processes",
        "Organized career development workshops and training sessions"
      ]
    },
    {
      id: 2,
      title: "Training & Development Lead",
      company: "Training & Placement Cell of SIES GST",
      period: "June 2023 - May 2024",
      description: "Responsible for developing and implementing training programs for students.",
      highlights: [
        "Designed and conducted skill development workshops",
        "Coordinated training sessions for technical and soft skills",
        "Mentored students for better career preparation"
      ]
    },
    {
      id: 3,
      title: "Joint-Secretary",
      company: "CSI SIESGST Student Chapter",
      period: "June 2022 - May 2023",
      description: "Served as joint-secretary for the Computer Society of India student chapter.",
      highlights: [
        "Organized technical events and workshops",
        "Managed chapter activities and member coordination",
        "Contributed to the growth of the student chapter"
      ]
    },
    {
      id: 4,
      title: "Active Council Member",
      company: "CSI SIESGST Student Chapter",
      period: "Feb 2022 - June 2022",
      description: "Active participation in organizing and managing chapter activities.",
      highlights: [
        "Participated in organizing technical events",
        "Supported various chapter initiatives and programs",
        "Contributed to event planning and execution"
      ]
    },
    {
      id: 5,
      title: "Event Host",
      company: "CSI SIESGST's Flagship event Innovations'2022",
      period: "Apr 2022",
      description: "Hosted the flagship innovation event showcasing student projects and innovations.",
      highlights: [
        "Successfully hosted the main innovation showcase event",
        "Coordinated with participants and judges",
        "Ensured smooth execution of the event program"
      ]
    }
  ];

  const publications = [
    {
      id: 1,
      title: "NetFortify: Advanced Remote Network Assessment & Digital Forensics Tool",
      type: "research",
      journal: "Springer Journal",
      issn: "10.1007/978-981-96-3284-8_16",
      identifierType: "doi",
      year: "2025"
    },
    {
      id: 2,
      title: "Machine Learning Based MOOC Recommendation System",
      type: "research",
      journal: "IJSSSR Journal",
      issn: "2583-7877",
      year: "2022"
    },
    {
      id: 3,
      title: "Class Interim (Classroom Management App)",
      type: "patent",
      journal: "Australian Patent",
      issn: "AU 2021106689",
      year: "Issued Nov 24, 2021"
    },
    {
      id: 4,
      title: "Machine learning-based method and System for determining depression and anxiety of a user",
      type: "patent",
      journal: "Australian Patent",
      issn: "AU 2021106719",
      year: "Issued Nov 17, 2021"
    }
  ];

  const renderExperience = (items) => {
    return items.map((item, index) => (
      <ExperienceCard
        key={item.id}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
      >
        <ExperienceHeader>
          <ExperienceIcon>
            {activeTab === 'internships' ? <FaBriefcase /> : <FaUsers />}
          </ExperienceIcon>
          <ExperienceInfo>
            <ExperienceTitle>{item.title}</ExperienceTitle>
            <ExperienceCompany>{item.company}</ExperienceCompany>
            <ExperiencePeriod>
              <FaCalendarAlt />
              {item.period}
            </ExperiencePeriod>
          </ExperienceInfo>
        </ExperienceHeader>
        
        <ExperienceDescription>{item.description}</ExperienceDescription>
        
        <ExperienceHighlights>
          {item.highlights.map((highlight, highlightIndex) => (
            <ExperienceHighlight key={highlightIndex}>
              {highlight}
            </ExperienceHighlight>
          ))}
        </ExperienceHighlights>
      </ExperienceCard>
    ));
  };

  return (
    <ExperienceSection id="experience">
      <Container>
        <SectionTitle
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Experience & Leadership
        </SectionTitle>
        
        <SectionSubtitle
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Professional experience, internships, and leadership roles that have shaped my career journey
        </SectionSubtitle>

        <ExperienceTabs
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <TabButton
            active={activeTab === 'internships'}
            onClick={() => setActiveTab('internships')}
          >
            Internships
          </TabButton>
          <TabButton
            active={activeTab === 'extraCurricular'}
            onClick={() => setActiveTab('extraCurricular')}
          >
            Leadership & Activities
          </TabButton>
        </ExperienceTabs>

        <ExperienceContent>
          {renderExperience(activeTab === 'internships' ? internships : extraCurricular)}
        </ExperienceContent>

        <PublicationsSection
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <PublicationsTitle>Publications & Patents</PublicationsTitle>
          
          <PublicationsGrid>
            {publications.map((publication, index) => (
              <PublicationCard
                key={publication.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <PublicationType type={publication.type}>
                  {publication.type === 'patent' ? 'Patent' : 'Research Paper'}
                </PublicationType>
                
                <PublicationTitle>{publication.title}</PublicationTitle>
                
                <PublicationDetails>
                  <strong>Journal:</strong> {publication.journal}
                </PublicationDetails>
                
                <PublicationDetails>
                  <strong>{publication.type === 'patent' ? 'Patent No:' : publication.identifierType === 'doi' ? 'DOI:' : 'ISSN:'}</strong> {publication.issn}
                </PublicationDetails>
                
                <PublicationDetails>
                  <strong>Year:</strong> {publication.year}
                </PublicationDetails>
              </PublicationCard>
            ))}
          </PublicationsGrid>
        </PublicationsSection>
      </Container>
    </ExperienceSection>
  );
};

export default Experience;
