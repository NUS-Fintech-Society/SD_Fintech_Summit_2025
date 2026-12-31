"use client";
import { useState } from "react";
import { FaPlus, FaMinus, FaMinusCircle, FaPlusCircle } from "react-icons/fa";
import { FAQItemProps } from "./FAQItem";
import { devpostLink, problemStatementFormLink } from "../summitLinks";

const devpostUrl = devpostLink || "https://nus-fintech-summit-2027.devpost.com/";
const devpostLinkText = devpostLink ? `(${devpostLink})` : devpostUrl;
const devpostNote = (
  <a
    href={devpostUrl}
    target="_blank"
    rel="noopener noreferrer"
    className="text-blue-700 underline hover:text-blue-900"
  >
    {devpostLinkText}
  </a>
);

export const FaqAccordion = ({ items }: { items: FAQItemProps[] }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleClick = (index: number) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <div className="space-y-2">
      {items.map((item, index) => (
        <div
          key={index}
          style={{ backgroundColor: "#dee6f2" }}
          className="rounded-lg p-8 shadow-sm"
        >
          <div
            className="flex items-center justify-between cursor-pointer"
            onClick={() => handleClick(index)}
          >
            <div className="flex items-center space-x-2">
              <span className="text-gray-400 font-bold text-lg">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-black text-lg font-semibold">
                {item.question}
              </h3>
            </div>
            <span className="text-gray-500">
              {activeIndex === index ? (
                <FaMinusCircle size={24} />
              ) : (
                <FaPlusCircle size={24} />
              )}
            </span>
          </div>
          {activeIndex === index && (
            <div className="mt-2 text-gray-600">{item.answer}</div>
          )}
        </div>
      ))}
    </div>
  );
};

export const mockData: Record<
  "openingCeremony" | "hackathon" | "workshops" | "demo" | "afterEventParty",
  FAQItemProps[]
> = {
  openingCeremony: [
    {
      question: "How do we sign up?",
      answer: (
        <>
          You are automatically registered for Opening Day after signing up
          for the hackathon via our devpost event page. {devpostNote}
        </>
      ),
    },
    {
      question: "What can I expect for the virtual opening day?",
      answer:
        "The opening day will be held virtually on 8 January 2027. The hackathon problem statements will be released on the same day. More information will be released closer to the date.",
    },
  ],
  hackathon: [
    {
      question: "Who is eligible to take part in the hackathon?",
      answer:
        "NUS Fintech Summit 2027 is open to all tertiary students in Singapore.",
    },
    {
      question: "Are there any requirements for the hackathon team formation?",
      answer:
        "The team should consist of 2-3 members from any tertiary institute. Please appoint a Team Lead to be the main point of contact throughout the hackathon.",
    },
    {
      question: "How do we sign up for the hackathon?",
      answer: (
        <>
          Registration for the NUS Fintech Summit 2027 hackathon is open from
          21 December 2026 to 7 January 2027. Please sign up as a team of 2-3
          members via our devpost. {devpostNote}
        </>
      ),
    },
    {
      question: "How do we choose our problem statement(s), and can we switch later?",
      answer: (
        <>
          After registering, please indicate your team&apos;s choice through{" "}
          {problemStatementFormLink ? (
            <a
              href={problemStatementFormLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700 underline hover:text-blue-900"
            >
              this form
            </a>
          ) : (
            "a form, which will be shared on this website once it is ready"
          )}
          . Each team may take on up to two problem statements: one from Ripple
          and one from Tiger Brokers. You may change your choices by editing
          your form response until 8 January 2027, 11:59 PM SGT. Choices will be
          final after that. Please edit your existing response instead of
          submitting a new one.
        </>
      ),
    },
    {
      question: "Will the hackathon be conducted remotely?",
      answer:
        "The hackathon will be in a hybrid format. Opening Day will be held remotely whereas the talks, workshops and Demo Day will be held in person. All hackathon participants must be physically present on 13th January 2027 for Demo Day.",
    },
    {
      question: "Where do we submit our files for the hackathon?",
      answer: (
        <>
          You may submit your files via our devpost by 12 January 2027, 11:59
          PM SGT. {devpostNote}
        </>
      ),
    },
    {
      question: "What is the judging criteria and submission requirements?",
      answer: (
        <>
          You may refer to our devpost. {devpostNote}
        </>
      ),
    },
    {
      question: "What does it cost?",
      answer: "No registration fee is required.",
    },
    {
      question: "Who do we reach out to if we have more enquiries?",
      answer:
        "If you have any further questions, you may contact us via nusfintech.ops@gmail.com or raise the question inside the official NUS Fintech Summit 2027 Telegram group, under the 'QnA' tab.",
    },
  ],
  workshops: [
    {
      question: "How do we sign-up?",
      answer: "Sign-up details will be released on this website, under the 'Workshops' tab.",
    },
    {
      question: "When are the workshops, panel discussions and talks?",
      answer:
        "They will be held on 11th and 12th January 2027.",
    },
    {
      question: "Are the workshops, panel discussions and talks compulsory for hackathon participants?",
      answer:
        "The workshops, panel discussions and talks are not compulsory. These are meant to provide participants with insights on the developments within the Fintech space.",
    },
    {
      question:
        "If I am not participating in the hackathon, can I still sign up for any of the workshops, panel discussions and talks?",
      answer:
        "Yes, they are open to all tertiary students and the public.",
    },
    {
      question: "How many sessions can I sign up for?",
      answer:
        "There is no limit to the number of sessions you can sign up for.",
    },
  ],
  demo: [
    {
      question: "How do we sign up?",
      answer: (
        <>
          You are automatically registered for Demo Day after signing up for
          the hackathon via our devpost event page. {devpostNote}
        </>
      ),
    },
    {
      question:
        "Must all hackathon participants be physically present at the venue?",
      answer:
        "Yes, all hackathon participants must be physically present on 13 January 2027 for Demo Day. Finalists will be announced on Demo Day.",
    },
  ],
  afterEventParty: [
    {
      question: "How do we sign up?",
      answer:
        "Sign-up links will be made available on our Linktree! This is a by-invite-only event.",
    },
    {
      question: "Who is Eligible?",
      answer:
        "Only finalists, sponsors, society members and workshop speakers will be eligible to join.",
    },
    {
      question: "What can I expect?",
      answer:
        "Networking sessions, free food and a nice night-out to round off the event!",
    },
    {
      question: "Any fees?",
      answer: "Entirely free! Just remember to RSVP once the link goes live!",
    },
  ],
};

export default FaqAccordion;

