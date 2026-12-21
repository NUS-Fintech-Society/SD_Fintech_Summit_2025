import React from 'react';
import AboutSection from '@/components/about/AboutSection';
import AboutButton from '@/components/about/AboutButton';
import Reveal from '@/components/ui/Reveal';

const AboutPage: React.FC = () => {
  return (
    <div className="bg-custom-background min-h-screen">
    <div className="container mx-auto p-8">

      <Reveal>
        <h1 className="text-3xl font-bold text-center text-header-color mb-8">FINTECH SUMMIT </h1>
        <AboutSection title="FINTECH SUMMIT" imageURL = "/SummitLogo2027.png"
        content="To Educate students with <strong>Fintech knowledge</strong> through events
        and industry projects, and connect and establish relationship
        with industry leaders." />
      </Reveal>

    <div className="mb-8" />

    <Reveal delay={120}>
      <h1 className="text-3xl font-bold text-center text-header-color mb-8">FINTECH SOCIETY</h1>
        <AboutSection
          title="FINTECH SOCIETY"
          imageURL="/fintech-logo.png"
          content={`<strong>NUS FinTech Society</strong> was founded in 2018 in collaboration with NUS Fintech Lab under NUS School of Computing.<br/><br/>
          We identify ourselves as Fintech enthusiasts looking for opportunities to learn and grow our knowledge, skills, and network in the Fintech Space.<br/><br/>
          In 2024, <strong>NUS Fintech Society</strong> has amassed over 200 members, making it one of NUS' largest student-run organizations.<br/><br/>
          <strong>Contact Us:</strong> <a href="mailto:nusfintech.ops@gmail.com" style="text-decoration: underline;">nusfintech.ops@gmail.com</a>`}
        >
        <AboutButton />
        </AboutSection>
    </Reveal>

      </div>
    </div>
  );
};

export default AboutPage;