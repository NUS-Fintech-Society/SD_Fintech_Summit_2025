import React from "react";
import Link from "next/link";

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
  "flex justify-center items-center group block bg-[#F9F9F9] p-6 rounded-md shadow-xs overflow-hidden border-2 border-[#E5E5E5] hover:border-[#F5A202] transition-all duration-[600ms]";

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

        return sponsor.link ? (
          <Link key={index} href={sponsor.link} className={cardClass}>
            {logo}
          </Link>
        ) : (
          <div key={index} className={cardClass}>
            {logo}
          </div>
        );
      })}
    </div>
  );
};

export default SponsorList;
