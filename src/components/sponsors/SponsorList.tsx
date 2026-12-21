import React from "react";
import Link from "next/link";
import Reveal from "../ui/Reveal";

export interface Sponsor {
  name: string;
  imgSrc: string;
  link?: string;
}

interface SponsorListProps {
  sponsors: Sponsor[];
  twoColumns?: boolean;
}

const cardClass =
  "flex justify-center items-center group block bg-[#F9F9F9] p-6 rounded-md shadow-xs overflow-hidden border-2 border-[#E5E5E5] hover:border-[#F5A202] hover:shadow-xl hover:scale-105 transition-all duration-300";

const SponsorList: React.FC<SponsorListProps> = ({ sponsors, twoColumns }) => {
  return (
    <div className={twoColumns ? "grid grid-cols-1 sm:grid-cols-2 gap-4" : "space-y-4"}>
      {sponsors.map((sponsor, index) => {
        const logo = (
          <div className="relative w-full h-24 overflow-hidden rounded-md max-w-[225px] mx-auto">
            <img
              src={sponsor.imgSrc}
              alt={sponsor.name}
              className="object-contain w-full h-full"
            />
          </div>
        );

        return (
          <Reveal key={index} delay={index * 60}>
            {sponsor.link ? (
              <Link href={sponsor.link} className={cardClass}>
                {logo}
              </Link>
            ) : (
              <div className={cardClass}>
                {logo}
              </div>
            )}
          </Reveal>
        );
      })}
    </div>
  );
};

export default SponsorList;
