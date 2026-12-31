import React from "react";
import DoubleCapsuleBanner from "../ui/home/DoubleCapsuleBanner";
import Reveal from "../ui/Reveal";

interface StatementOverview {
  title: string;
  tagline: string;
  body: string;
}

const RELEASE_NOTE =
  "This is only a synopsis. The detailed problem statement drops on 8 January 2027.";

const RIPPLE_STATEMENTS: StatementOverview[] = [
  {
    title: "Agentic treasury on XRPL",
    tagline: "Would you trust an AI with the company account?",
    body: "Businesses spend hours every week matching invoices, paying people across borders and moving cash between accounts. AI agents could already take on much of that work, yet few businesses are ready to hand over the money. Explore what it would take to earn that trust, and the role the XRP Ledger could play.",
  },
  {
    title: "Machine payments on XRPL",
    tagline: "What happens when software can pay for itself?",
    body: "AI agents rely on data, computing power and online services to get things done, but there is usually still a human holding the card. As agents become more independent, the way they pay has to catch up. Step into a world where software is the customer and payments settle on the XRP Ledger.",
  },
];

const TIGER_STATEMENTS: StatementOverview[] = [
  {
    title: "AI for Financial News",
    tagline: "The headline is out. What does it actually mean?",
    body: "Markets move on earnings, policy changes and breaking news, and the same event can lift one industry while hurting another. Everyday investors can read the headline in seconds, but knowing what it could mean is much harder. Explore how AI can bring context and clarity to financial news, so people can make more informed decisions of their own.",
  },
];

interface CompanyProblemSectionProps {
  name: string;
  logoSrc: string;
  statements: StatementOverview[];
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
            className="bg-[#D9D9D9] w-full min-h-28 rounded-md p-5 text-[#0B2858] shadow-md flex flex-col items-center justify-center text-center gap-2"
          >
            <span className="bg-[#0B2858] text-white text-xs font-bold uppercase tracking-widest rounded-full px-3 py-1">
              Synopsis
            </span>
            <span className="text-sm font-semibold uppercase tracking-wide text-[#0B2858]/70">
              Problem Statement {(startNumber ?? 1) + i}
            </span>
            <span className="text-xl font-bold leading-snug">{statement.title}</span>
            <span className="italic font-semibold">{statement.tagline}</span>
            <span className="text-base leading-relaxed">{statement.body}</span>
            <span className="mt-2 bg-[#F5A202] text-[#0B2858] text-sm font-bold rounded-md px-3 py-2">
              {RELEASE_NOTE}
            </span>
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
            statements={RIPPLE_STATEMENTS}
          />
        </Reveal>
        <Reveal delay={120} className="w-full sm:w-10/12 lg:w-5/12">
          <CompanyProblemSection
            name="Tiger Brokers"
            logoSrc="/sponsors/TigerBrokers.png"
            statements={TIGER_STATEMENTS}
            startNumber={3}
          />
        </Reveal>
      </div>
    </div>
  );
};

export default ProblemStatement;
