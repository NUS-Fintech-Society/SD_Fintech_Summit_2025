"use client";

import React, { useState } from "react";
import { FaChevronDown, FaChevronUp, FaStore } from "react-icons/fa";
import {
  demoDaySchedule,
  spanningScheduleItems,
} from "./scheduleData";

const DemoDaySchedule: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div
      className="grid gap-x-4 sm:gap-x-6 w-full"
      style={{ gridTemplateColumns: "1fr 110px" }}
    >
      {/* Continuous connecting line behind the sequential items */}
      <div
        style={{
          gridColumn: 1,
          gridRow: `1 / ${demoDaySchedule.length + 1}`,
        }}
        className="relative"
      >
        <div className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-[#F5A202]/20 via-[#F5A202] to-[#F5A202]/20" />
      </div>

      {demoDaySchedule.map((item, index) => {
        const isExpandable = !!item.details;
        const isExpanded = expandedId === item.id;

        return (
          <div
            key={item.id}
            style={{ gridColumn: 1, gridRow: index + 1 }}
            className="relative pl-8 pb-8 last:pb-0"
          >
            <span className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-[#F5A202] ring-4 ring-[#102A71]" />

            <p className="text-sm font-bold text-[#F5A202] mb-1">
              {item.time}
            </p>

            <div className="bg-white rounded-md shadow-md overflow-hidden">
              <div
                className={`flex items-center gap-3 p-4 ${
                  isExpandable ? "cursor-pointer" : ""
                }`}
                onClick={isExpandable ? () => toggle(item.id) : undefined}
              >
                {item.logoSrc && (
                  <img
                    src={item.logoSrc}
                    alt={item.title}
                    className="h-8 w-20 object-contain shrink-0"
                  />
                )}
                <div className="flex-1">
                  <p className="font-bold text-[#0B2858]">{item.title}</p>
                  {item.note && (
                    <p className="text-sm text-gray-600">{item.note}</p>
                  )}
                </div>
                {isExpandable && (
                  <span className="text-gray-500 shrink-0">
                    {isExpanded ? <FaChevronUp /> : <FaChevronDown />}
                  </span>
                )}
              </div>

              {isExpandable && isExpanded && item.details && (
                <div className="px-4 pb-4 pt-2 border-t border-gray-100 text-[#0B2858] space-y-2">
                  <p className="font-semibold">{item.details.topic}</p>
                  <p className="text-sm text-gray-700">
                    Venue: {item.details.venue}
                  </p>
                  <p className="text-sm text-gray-700">
                    Speakers: {item.details.speakers.join(", ")}
                  </p>
                  {item.details.synopsis && (
                    <p className="text-sm text-gray-700 leading-relaxed">
                      {item.details.synopsis}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        );
      })}

      {spanningScheduleItems.map((span) => {
        const startIndex = demoDaySchedule.findIndex(
          (i) => i.id === span.spanFromId
        );
        const endIndex = demoDaySchedule.findIndex(
          (i) => i.id === span.spanToId
        );

        return (
          <div
            key={span.id}
            style={{
              gridColumn: 2,
              gridRow: `${startIndex + 1} / ${endIndex + 2}`,
            }}
            className="relative flex justify-center py-1"
          >
            <div className="w-full rounded-2xl bg-gradient-to-b from-[#FDCF03] to-[#FFA200] shadow-[0_4px_10px_rgba(0,0,0,0.4)] flex flex-col items-center justify-center gap-3 py-4">
              <FaStore className="text-[#102A71] text-2xl shrink-0" />
              <span
                className="text-sm font-bold text-[#102A71] text-center leading-tight whitespace-nowrap"
                style={{ writingMode: "vertical-rl" }}
              >
                {span.title} &middot; {span.time}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default DemoDaySchedule;
