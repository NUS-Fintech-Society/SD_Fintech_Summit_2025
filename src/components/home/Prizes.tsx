import React from 'react';
import DoubleCapsuleBanner from '../ui/home/DoubleCapsuleBanner';
import Reveal from '../ui/Reveal';

const prizes = [
  { place: '2nd', amount: '$1,000', bg_color: "bg-[#E0E0E0]", text_color: "text-[#E0E0E0]", glow: "rgba(224,224,224,0.6)", height: "h-40 sm:h-44", amountSize: "text-3xl" },
  { place: '1st', amount: '$2,000', bg_color: "bg-[#FFD966]", text_color: "text-[#FFD966]", glow: "rgba(255,217,102,0.65)", height: "h-40 sm:h-60", amountSize: "text-4xl" },
  { place: 'Most Innovative', amount: '$500', bg_color: "bg-[#CD7F32]", text_color: "text-[#CD7F32]", glow: "rgba(205,127,50,0.6)", height: "h-40 sm:h-36", amountSize: "text-3xl" },
];

const Prizes: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-4 my-8">
      {/* Section Title */}
      <DoubleCapsuleBanner title="Prizes per Problem Statement" />

      {/* Prizes Container */}
      <div className="flex flex-col sm:flex-row items-center sm:items-end justify-center w-full max-w-2xl mt-8 space-y-0 sm:space-y-0 sm:space-x-4">
        {prizes.map((prize, index) => (
          <Reveal
            key={index}
            delay={index * 120}
            className={`w-full sm:w-1/3 ${
              prize.place === '1st' ? 'order-first sm:order-none mb-6 sm:mb-0' : ''
            }`}
          >
            <div
              style={{ ["--glow" as string]: prize.glow } as React.CSSProperties}
              className={`relative flex flex-col items-center text-center rounded-lg px-6 py-8 transition-all duration-300 shadow-[0_0_20px_var(--glow)] hover:scale-110 hover:shadow-[0_0_45px_var(--glow)] ${
                prize.place === '1st' ? 'z-0' : 'z-10'
              } ${prize.height} w-full bg-gradient-to-br from-[#1E4D8C] to-[#0C2859]`}
            >
              {/* Glossy shine overlay, clipped to the card's rounded corners */}
              <div className="absolute inset-0 rounded-lg overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/25 to-transparent" />
                <div className="absolute inset-y-0 -left-1/2 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[-20deg] animate-shimmer" />
              </div>

              {/* Place Label */}
              <div className={`absolute -top-5 ${prize.bg_color} text-[#0C2859] text-lg font-semibold whitespace-nowrap px-4 py-2 rounded-full shadow-md`}>
                {prize.place}
              </div>

              {/* Prize Amount */}
              <div className={`${prize.text_color} ${prize.amountSize} font-bold mt-6`}>
                {prize.amount}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
};

export default Prizes;