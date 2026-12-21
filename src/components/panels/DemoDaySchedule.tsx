"use client";

import React, { useState } from "react";
import { FaChevronDown, FaChevronUp, FaStore } from "react-icons/fa";
import Reveal from "../ui/Reveal";
import {
  demoDaySchedule,
  spanningScheduleItems,
} from "./scheduleData";

const findRowIndex = (cellId: string) =>
  demoDaySchedule.findIndex((row) =>
    row.cells.some((cell) => cell.id === cellId)
  );

const DemoDaySchedule: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div
      className="grid gap-x-3 sm:gap-x-6 w-full grid-cols-[minmax(0,1fr)_56px] sm:grid-cols-[minmax(0,1fr)_110px]"
    >
      {/* Continuous connecting line behind the sequential rows */}
      <div
        style={{
          gridColumn: 1,
          gridRow: `1 / ${demoDaySchedule.length + 1}`,
        }}
        className="relative"
      >
        <div className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-[#F5A202]/20 via-[#F5A202] to-[#F5A202]/20" />
      </div>

      {demoDaySchedule.map((row, index) => (
        <Reveal
          key={row.time + index}
          delay={index * 80}
          style={{ gridColumn: 1, gridRow: index + 1 }}
          className="relative pl-8 pb-8 last:pb-0 min-w-0"
        >
          <span className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-[#F5A202] ring-4 ring-[#102A71]" />

          <p className="text-sm font-bold text-[#F5A202] mb-1">{row.time}</p>

          <div
            className={`grid gap-3 min-w-0 ${
              row.cells.length > 1 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1"
            }`}
          >
            {row.cells.map((cell) => {
              const isExpandable = !!cell.details;
              const isExpanded = expandedId === cell.id;

              return (
                <div
                  key={cell.id}
                  className="bg-white rounded-md shadow-md overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl"
                >
                  <div
                    className={`flex items-center gap-3 p-4 ${
                      isExpandable ? "cursor-pointer" : ""
                    }`}
                    onClick={isExpandable ? () => toggle(cell.id) : undefined}
                  >
                    {cell.logoSrc && (
                      <img
                        src={cell.logoSrc}
                        alt={cell.title}
                        className="h-8 w-14 sm:w-20 object-contain shrink-0"
                      />
                    )}
                    <div className="flex-1 min-w-0 break-words">
                      <p className="font-bold text-[#0B2858]">{cell.title}</p>
                      {cell.note && (
                        <p className="text-sm text-gray-600">{cell.note}</p>
                      )}
                    </div>
                    {isExpandable && (
                      <span className="text-gray-500 shrink-0">
                        {isExpanded ? <FaChevronUp /> : <FaChevronDown />}
                      </span>
                    )}
                  </div>

                  {isExpandable && isExpanded && cell.details && (
                    <div className="px-4 pb-4 pt-2 border-t border-gray-100 text-[#0B2858] space-y-2">
                      <p className="font-semibold">{cell.details.topic}</p>
                      <p className="text-sm text-gray-700">
                        Venue: {cell.details.venue}
                      </p>
                      <p className="text-sm text-gray-700">
                        Speakers: {cell.details.speakers.join(", ")}
                      </p>
                      {cell.details.synopsis && (
                        <p className="text-sm text-gray-700 leading-relaxed">
                          {cell.details.synopsis}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Reveal>
      ))}

      {spanningScheduleItems.map((span) => {
        const startIndex = findRowIndex(span.spanFromId);
        const endIndex = findRowIndex(span.spanToId);

        return (
          <Reveal
            key={span.id}
            delay={startIndex * 80}
            style={{
              gridColumn: 2,
              gridRow: `${startIndex + 1} / ${endIndex + 2}`,
            }}
            className="relative flex justify-center py-1 min-w-0"
          >
            <div className="w-full rounded-2xl bg-gradient-to-b from-[#FDCF03] to-[#FFA200] shadow-[0_4px_10px_rgba(0,0,0,0.4)] flex flex-col items-center justify-center gap-3 py-4 transition-all duration-300 hover:scale-105 hover:shadow-[0_6px_18px_rgba(0,0,0,0.5)]">
              <FaStore className="text-[#102A71] text-2xl shrink-0" />
              <span
                className="text-sm font-bold text-[#102A71] text-center leading-tight whitespace-nowrap"
                style={{ writingMode: "vertical-rl" }}
              >
                {span.title} &middot; {span.time}
              </span>
            </div>
          </Reveal>
        );
      })}
    </div>
  );
};

export default DemoDaySchedule;
