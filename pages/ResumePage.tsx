
import React from 'react';
import { DownloadIcon, GitHubIcon, LinkedInIcon } from '../components/Icons';

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="mb-8">
    <h2 className="text-2xl font-bold text-brand-dark mb-4 border-b-2 border-brand-blue pb-2">{title}</h2>
    {children}
  </div>
);

const ListItem: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <li className="mb-2 text-brand-gray">{children}</li>
);

const SkillPill: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <span className="inline-block bg-blue-100 text-brand-blue-dark rounded-full px-3 py-1 text-sm font-semibold mr-2 mb-2">{children}</span>
);

const ResumePage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <h1 className="text-4xl font-bold text-brand-dark">Resume</h1>
        <a 
          href={`${import.meta.env.BASE_URL}Resume_Firiuza.pdf`}
          download="Resume_Firiuza_Akhmetsafina.pdf"
          className="mt-4 md:mt-0 inline-flex items-center gap-2 bg-brand-blue-dark text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:bg-blue-700 transition-all duration-300"
        >
          <DownloadIcon className="h-5 w-5" />
          Download PDF
        </a>
      </div>

      <div className="bg-white p-8 rounded-lg shadow-lg">
        <Section title="Education">
          <ul>
            <ListItem><strong>KNRTU (Kazan National Research Technological University)</strong></ListItem>
            <ListItem><strong>HSE Robotics Lab</strong> - Research Assistant</ListItem>
            <ListItem><strong>School 21 (by Sberbank)</strong> - C & Algorithms</ListItem>
            <ListItem><strong>Stanford University Code in Place</strong> - Python</ListItem>
          </ul>
        </Section>
        
        <Section title="Honors & Awards">
          <ul>
            <ListItem>Gold & Silver Medals at WorldSkills Competitions</ListItem>
            <ListItem>Gazprom Inter-Regional Olympiad Winner</ListItem>
            <ListItem>Polygence Research Symposium Finalist</ListItem>
            <ListItem>Stanford Code in Place - Selected as Section Leader (Teaching Role)</ListItem>
          </ul>
        </Section>

        <Section title="Skills">
            <div>
              <h3 className="text-lg font-semibold text-brand-dark mb-2">Technical</h3>
              <SkillPill>Python</SkillPill>
              <SkillPill>C</SkillPill>
              <SkillPill>SQL</SkillPill>
              <SkillPill>Fusion 360</SkillPill>
              <SkillPill>SolidWorks</SkillPill>
              <SkillPill>AI/ML</SkillPill>
              <SkillPill>Computer Vision</SkillPill>
            </div>
            <div className="mt-4">
              <h3 className="text-lg font-semibold text-brand-dark mb-2">Professional</h3>
              <SkillPill>Public Speaking</SkillPill>
              <SkillPill>Leadership</SkillPill>
              <SkillPill>Project Management</SkillPill>
              <SkillPill>Entrepreneurship</SkillPill>
            </div>
        </Section>

        <Section title="Research">
          <ul>
            <ListItem>Development of biodegradable plastics from starch.</ListItem>
            <ListItem>AI-driven 3D modeling for custom mechanical parts.</ListItem>
            <ListItem>Robotics applications in medical waste management.</ListItem>
          </ul>
        </Section>

        <Section title="Experience">
          <ul>
            <ListItem><strong>HSE Robotics Lab</strong> - Developed medical waste sorting robot.</ListItem>
            <ListItem><strong>VAIR Technologies</strong> - Co-founder, developed TrackPosture AI.</ListItem>
            <ListItem><strong>Sibur</strong> - Internship, worked on polymer recycling processes.</ListItem>
            <ListItem><strong>TRUKS</strong> - Founder, logistics and supply chain optimization project.</ListItem>
          </ul>
        </Section>

        <div className="text-center mt-12">
            <h2 className="text-2xl font-bold text-brand-dark mb-4">Find Me Online</h2>
            <div className="flex justify-center space-x-6">
                <a href="https://www.linkedin.com/in/firyuza-akhmetsafina-3821082b0" target="_blank" rel="noopener noreferrer" className="text-brand-gray hover:text-brand-blue-dark transition-colors">
                    <LinkedInIcon className="h-8 w-8" />
                </a>
                <a href="https://github.com/faxmetsafina" target="_blank" rel="noopener noreferrer" className="text-brand-gray hover:text-brand-blue-dark transition-colors">
                    <GitHubIcon className="h-8 w-8" />
                </a>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ResumePage;