import { IWorkShop } from "./types";

// day1 = 11 Jan 2027, day2 = 12 Jan 2027. An empty day shows "To be released".
export const workshopsMockData: Record<string, IWorkShop[]> = {
  day1: [
    {
      date: "11 Jan 2027",
      time: "11:00am – 11:45am",
      venue: "NUS COM3 MPH",
      imageSrc: "/sponsors/Aspire.png",
      imageAlt: "Aspire",
      title: "Career Preparation and Interviewing Session",
      company: "Aspire",
      description: "",
      speakers: ["Kim Ng (Global Head of Talent, Aspire)"],
      learningObjectives: [
        "Understand what recruiters and HR look for when screening candidates for fintech internships and graduate roles.",
        "Learn how to present a CV and LinkedIn profile that gets noticed.",
        "Prepare for interviews, including common questions and mistakes to avoid.",
        "Understand how to show potential and fit when experience is limited.",
      ],
      expectedOutcomes: [
        "Students gain a hiring-side view of how applications are assessed.",
        "Students leave with practical steps to improve their CVs and interview readiness before the next recruitment cycle.",
        "Students can ask an HR practitioner direct questions about recruitment.",
      ],
    },
    {
      date: "11 Jan 2027",
      time: "1:00pm – 1:45pm",
      venue: "NUS COM3 MPH",
      imageSrc: "/sponsors/Helicap.png",
      imageAlt: "Helicap",
      title: "Private Credit Fireside Chat",
      company: "Helicap",
      description: "",
      speakers: ["Louis Gia-Quan Lam (Vice President, Securities)"],
      learningObjectives: [
        "Understanding private credit as an asset class: how it differs from bank lending and public bond markets, and why investors allocate to it.",
        "How fintech lending is financed: how private credit funds provide capital to digital lenders in Southeast Asia and how deals are structured.",
        "Credit analytics in practice: how data and credit analytics are used to underwrite borrowers without traditional credit histories.",
        "Careers in private credit: the roles, skills and pathways into private credit and securities for fintech-minded students.",
      ],
      expectedOutcomes: [
        "Students gain a working understanding of the private credit market in Southeast Asia and where fintech fits into it.",
        "Students can engage directly with a practitioner from a MAS-regulated private credit firm and ask about career pathways.",
      ],
    },
  ],
  day2: [
    {
      date: "12 Jan 2027",
      time: "10:00am – 10:30am",
      venue: "To be released on a later date.",
      imageSrc: "/sponsors/OpenGovernmentProducts.png",
      imageAlt: "Open Government Products (OGP)",
      title: "Fireside Chat featuring its PaySG team",
      company: "Open Government Products (OGP)",
      description: "",
      speakers: ["Mahirah Law (Senior Product Ops Specialist)"],
      learningObjectives: [
        "Building a payment product for government: PaySG's origins and current plans.",
        "OGP's public impact through PaySG and similar products such as RedeemSG (for CDC Vouchers).",
        "Working as a tech professional in government.",
      ],
      expectedOutcomes: [
        "Students understand how a government payments product is conceived, built and scaled.",
        "Students gain insight into product, engineering and operations roles in government technology.",
        "Students can ask OGP practitioners directly about careers in public-sector tech.",
      ],
    },
    {
      date: "12 Jan 2027",
      time: "3:30pm – 4:30pm",
      venue: "NUS COM3 MPH",
      imageSrc: "/sponsors/TigerBrokers.png",
      imageAlt: "Tiger Brokers",
      title: 'Seminar: "Decoding News Headlines: What They Mean for Investors"',
      company: "Tiger Brokers",
      description:
        "The same market development can present different opportunities and risks across companies, sectors and asset classes. For example, interest rate changes can affect banks, property companies, growth stocks and bonds in different ways. Other examples include commodity price movements, currency fluctuations and government policies such as tariffs. This session introduces a structured framework for turning financial news into market insights by identifying who is affected, how they are affected, and what investors should watch next.",
      speakers: ["To be released on a later date."],
    },
  ],
};
