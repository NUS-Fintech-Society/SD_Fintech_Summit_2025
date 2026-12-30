"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Reveal from '../ui/Reveal';

type TimelineItemType = {
  title: string;
  description: string[];
  note?: React.ReactNode;
  date: string;
  link?: string;
};

const timelineItems: TimelineItemType[] = [
  {
    title: "Registrations Open",
    description: ["Open for teams of 2-3 members."],
    date: "21 DEC 2026",
  },
  {
    title: "Registrations Close",
    description: ["Last day to sign up for the hackathon."],
    date: "07 JAN 2027",
  },
  {
    title: "Virtual Opening Day",
    description: ["Hackathon problem statements released.", "Workshop on XRPL Development for Ripple Track.", "Last day to choose or switch your problem statement(s), by 11:59 PM SGT."],
    note: "*More information will be released closer to the date.",
    date: "08 JAN 2027",
  },
  {
    title: "Workshops, Panel Discussions & Talks",
    description: ["Two days of workshops, panel discussions and talks."],
    note: (
      <>
        View information{" "}
        <Link
          href="/workshops/day1"
          className="underline font-semibold text-[#102B71] hover:text-[#F5A202] transition-colors"
        >
          here
        </Link>
        .
      </>
    ),
    date: "11-12 JAN 2027",
  },
  {
    title: "Hackathon Submission Deadline",
    description: ["Final project submissions."],
    date: "12 JAN 2027 (11:59 PM SGT)",
  },
  {
    title: "Demo Day",
    description: [
      "Hackathon judging & finalist selection (finalists to be announced on Demo Day)",
      "Panel sharings",
      "Finalist presentations & judging",
      "Prize presentation",
      "Sponsor booths",
    ],
    note: "*Lunch will be provided for all participants on Demo Day",
    date: "13 JAN 2027",
  },
];


const Timeline = () => {
  const [isVisible, setIsVisible] = useState(true);

  const toggleTimeline = () => {
    setIsVisible(!isVisible);
  };

  return (
    <div className="my-8">
      <div className="relative flex items-center justify-center">
        <button
          onClick={toggleTimeline}
          className="group bg-[#D9D9D9] text-[#102B71] py-2 px-16 rounded-full font-semibold hover:bg-[#F5A202] transition duration-300 mx-auto block text-4xl mb-12 shadow-[0_4px_14px_rgba(0,0,0,0.6)] hover:shadow-[0_6px_18px_rgba(0,0,0,0.8)]"
        >
          <div className="absolute pl-44 pt-7 z-28">
            <svg
              className="w-10 h-10 group-hover:w-8 group-hover:h-8 transition-transform duration-300"
              viewBox="0 0 24 24"
              fill="white"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M4.71152 3.67446C4.17096 3.46151 3.90067 3.35504 3.72846 3.41232C3.57892 3.46207 3.46158 3.5794 3.41184 3.72894C3.35455 3.90116 3.46102 4.17144 3.67397 4.71201L8.97461 18.1675C9.14612 18.6028 9.23188 18.8205 9.37164 18.9079C9.49348 18.9841 9.64219 19.0041 9.77986 18.963C9.93778 18.9158 10.0782 18.7286 10.3589 18.3542L12.4996 15.5001L15.9489 20.2429C16.1385 20.5036 16.2334 20.634 16.3542 20.6885C16.4602 20.7363 16.5796 20.7457 16.6918 20.715C16.8196 20.68 16.9336 20.566 17.1616 20.338L20.3376 17.1621C20.5655 16.9341 20.6795 16.8201 20.7145 16.6923C20.7452 16.5801 20.7359 16.4607 20.688 16.3547C20.6335 16.2338 20.5032 16.139 20.2424 15.9494L15.4996 12.5001L18.3538 10.3594C18.7281 10.0787 18.9153 9.93827 18.9625 9.78035C19.0036 9.64268 18.9836 9.49397 18.9074 9.37213C18.82 9.23237 18.6024 9.14661 18.167 8.97509L4.71152 3.67446Z"
                stroke="black"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          TIMELINE
        </button>
      </div>

      {isVisible && (
        <div className="max-w-3xl mx-auto px-4">
          {timelineItems.map((item, index) => (
            <Reveal key={index} delay={index * 100}>
              <div className="flex gap-5 md:gap-8 group">
                {/* Rail: dot (aligned with the date line) + connecting line */}
                <div className="flex flex-col items-center shrink-0 w-8">
                  <div className="mt-[2.125rem] w-8 h-8 rounded-full bg-[#F5A202] border-4 border-[#102B71] shadow-[0_4px_14px_rgba(0,0,0,0.6)] transition-transform duration-300 group-hover:scale-125" />
                  {index < timelineItems.length - 1 && (
                    <div className="flex-1 w-0.5 bg-slate-300/70 mt-2" />
                  )}
                </div>

                <div
                  className="flex-1 min-w-0 mb-8 bg-[#D9D9D9] p-8 rounded-lg border-l-8 border-l-[#F5A202] shadow-[0_4px_10px_rgba(0,0,0,0.6)] transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl"
                >
                  <div className="text-3xl font-bold text-[#102B71] mb-2">
                    {item.date}
                  </div>
                  <div className="font-bold text-slate-900 mb-2">
                    {item.title}
                  </div>
                  <ul className="text-slate-500 mb-4 list-disc list-inside space-y-1">
                    {item.description.map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                  </ul>
                  {item.note && (
                    <div className="text-slate-500 text-sm italic -mt-2 mb-4">
                      {item.note}
                    </div>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
};

export default Timeline;