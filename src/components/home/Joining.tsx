"use client";

import React from 'react';
import CircleCapsuleBanner from '../ui/home/CircleCapsuleBanner';
import { devpostLink, summitTelegramLink, telegramLink } from '../summitLinks';

const Joining: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-4 mt-4 mb-4">
      <CircleCapsuleBanner title="Joining the Hackathon" />
      <div className="bg-[#0B2858] text-[#FFA200] w-full sm:w-10/12 lg:w-9/12 min-h-28 rounded-md p-4 text-lg leading-relaxed text-[#0B2858] shadow-md">
        <p className="text-justify text-[#FFA200] mb-4">
          Teams will first register for the hackathon and choose the track they wish to join.
        </p>
        <p className="text-justify text-[#FFA200] mb-4">
          To participate, you may form teams of 2-3 members. Register via the {devpostLink ? <a href={devpostLink} target="_blank" rel="noopener noreferrer" className="underline">Fintech Summit 2027 hackathon devpost</a> : "Fintech Summit 2027 hackathon devpost (link TBC)"}. Additionally, you are required to create a devpost account at <a href="https://devpost.com" target="_blank" rel="noopener noreferrer" className="underline">devpost.com</a>. Kindly ensure that your account is created with the same email in the registration for verification purposes.
        </p>
        <p className="text-justify text-[#FFA200] mb-4">
          After creating a devpost account, they may visit the {devpostLink ? <a href={devpostLink} target="_blank" rel="noopener noreferrer" className="underline">hackathon devpost site</a> : "hackathon devpost site"} where there will be an option to join the hackathon. For more details and general help, participants may refer to the <a href="https://help.devpost.com/collection/7-devpost-hackathon-participants" target="_blank" rel="noopener noreferrer" className="underline">devpost help centre</a> for hackathon participants.
        </p>
        <p className="text-justify text-[#FFA200] mb-4">
          Shortlisted teams will be announced during Demo Day on 13th January and will have to present their prototypes to our sponsor judges.
        </p>
        <div className="flex flex-col md:flex-row gap-4 lg:gap-8 justify-center text-center items-center">
          {devpostLink ? (
            <a
              href={devpostLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-2 bg-[#FFA200] text-[#0B2858] font-semibold rounded-lg hover:bg-[#cc8400]"
            >
              Register Here
            </a>
          ) : (
            <button
              type="button"
              disabled
              title="Registrations open 20 December 2026"
              className="inline-block px-6 py-2 bg-[#D9D9D9] text-[#0B2858] text-center font-semibold rounded-lg cursor-not-allowed"
            >
              Register Here
            </button>
          )}
          <a
            href={telegramLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-2 bg-[#FFA200] text-[#0B2858] font-semibold rounded-lg hover:bg-[#cc8400]"
          >
            NUS Fintech Community Channel
          </a>
          <a
            href={summitTelegramLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-2 bg-[#FFA200] text-[#0B2858] font-semibold rounded-lg hover:bg-[#cc8400]"
          >
            Summit 2027 Group Chat
          </a>
        </div>
      </div>
    </div>
  );
};

export default Joining;