"use client";

import React from 'react';
import CircleCapsuleBanner from '../ui/home/CircleCapsuleBanner';
import Reveal from '../ui/Reveal';
import { devpostLink, problemStatementFormLink, summitTelegramLink, telegramLink } from '../summitLinks';

const Joining: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-4 mt-4 mb-4">
      <CircleCapsuleBanner title="Joining the Hackathon" />
      <Reveal className="w-full sm:w-10/12 lg:w-9/12">
      <div className="bg-[#0B2858] text-[#FFA200] w-full min-h-28 rounded-md p-4 text-lg leading-relaxed text-[#0B2858] shadow-md">
        <p className="text-justify text-[#FFA200] mb-4">
          Teams will first register for the hackathon, then choose the problem statement(s) they wish to work on through {problemStatementFormLink ? <a href={problemStatementFormLink} target="_blank" rel="noopener noreferrer" className="underline">this form</a> : "a form, which will be shared here once it is ready"}. Each team may take on up to two: one from Ripple and one from Tiger Brokers. A synopsis of each problem statement is available above.
        </p>
        <p className="text-justify text-[#FFA200] mb-4">
          Teams may change their choices by editing their form response until 8 January 2027, 11:59 PM SGT. Choices will be final after that.
        </p>
        <p className="text-justify text-[#FFA200] mb-4">
          To participate, you may form teams of 2-3 members. Additionally, every member is required to create a devpost account at <a href="https://devpost.com" target="_blank" rel="noopener noreferrer" className="underline">devpost.com</a> and join via the {devpostLink ? <a href={devpostLink} target="_blank" rel="noopener noreferrer" className="underline">Fintech Summit 2027 hackathon devpost site</a> : "Fintech Summit 2027 hackathon devpost site"}.
        </p>
        <p className="text-justify text-[#FFA200] mb-4">
          For more details and general help, participants may refer to the <a href="https://help.devpost.com/collection/7-devpost-hackathon-participants" target="_blank" rel="noopener noreferrer" className="underline">devpost help centre</a> for hackathon participants.
        </p>
        <p className="text-justify text-[#FFA200] mb-4">
          Shortlisted finalist teams will be announced during Demo Day on 13th January and will get the chance to present their prototypes to our sponsor judges.
        </p>
        <div className="flex flex-col md:flex-row gap-4 lg:gap-8 justify-center text-center items-center">
          {devpostLink ? (
            <a
              href={devpostLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-2 bg-[#FFA200] text-[#0B2858] font-semibold rounded-lg transition-transform duration-200 hover:bg-[#cc8400] hover:scale-105"
            >
              Register Here
            </a>
          ) : (
            <button
              type="button"
              disabled
              title="Registrations open 21 December 2026"
              className="inline-block px-6 py-2 bg-[#D9D9D9] text-[#0B2858] text-center font-semibold rounded-lg cursor-not-allowed"
            >
              Register Here
            </button>
          )}
          <a
            href={telegramLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-2 bg-[#FFA200] text-[#0B2858] font-semibold rounded-lg transition-transform duration-200 hover:bg-[#cc8400] hover:scale-105"
          >
            NUS Fintech Community Channel
          </a>
          <a
            href={summitTelegramLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-2 bg-[#FFA200] text-[#0B2858] font-semibold rounded-lg transition-transform duration-200 hover:bg-[#cc8400] hover:scale-105"
          >
            Summit 2027 Group Chat
          </a>
        </div>
      </div>
      </Reveal>
    </div>
  );
};

export default Joining;