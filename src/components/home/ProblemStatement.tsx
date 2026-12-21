import React from "react";
import DoubleCapsuleBanner from "../ui/home/DoubleCapsuleBanner";
import Reveal from "../ui/Reveal";

const PLACEHOLDER_TEXT = "To be released on 8 January 2027.";

interface CompanyProblemSectionProps {
  name: string;
  logoSrc: string;
  statements: string[];
  startNumber?: number;
}

const CompanyProblemSection: React.FC<CompanyProblemSectionProps> = ({
  name,
  logoSrc,
  statements,
  startNumber,
}) => {
  return (
    <div className="flex flex-col items-center w-full h-full bg-[#F9F9F9] rounded-md shadow-md border-2 border-[#E5E5E5] p-6 space-y-4 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:border-[#F5A202]">
      <div className="relative w-full h-20 max-w-[200px]">
        <img src={logoSrc} alt={name} className="object-contain w-full h-full" />
      </div>
      <span className="text-[#0B2858] text-lg font-bold">{name}</span>
      <div className="w-full space-y-3">
        {statements.map((statement, i) => (
          <div
            key={i}
            className="bg-[#D9D9D9] w-full min-h-28 rounded-md p-4 text-lg leading-relaxed text-[#0B2858] shadow-md flex flex-col items-center justify-center text-center"
          >
            {(statements.length > 1 || startNumber !== undefined) && (
              <span className="font-semibold mb-1">
                Problem Statement {(startNumber ?? 1) + i}
              </span>
            )}
            <span>{statement}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const ProblemStatement: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-4 my-4">
      <DoubleCapsuleBanner title="Problem Statement" />
      <div className="flex flex-col lg:flex-row items-stretch justify-center gap-6 w-full mt-12">
        <Reveal className="w-full sm:w-10/12 lg:w-5/12">
          <CompanyProblemSection
            name="Ripple"
            logoSrc="/sponsors/RippleTrimmed.png"
            statements={[PLACEHOLDER_TEXT, PLACEHOLDER_TEXT]}
          />
        </Reveal>
        <Reveal delay={120} className="w-full sm:w-10/12 lg:w-5/12">
          <CompanyProblemSection
            name="Tiger Brokers"
            logoSrc="/sponsors/TigerBrokers.png"
            statements={[PLACEHOLDER_TEXT]}
            startNumber={3}
          />
        </Reveal>
      </div>
    </div>
  );
};

export default ProblemStatement;
