import Link from "next/link";
import { workshopsMockData } from "@/components/workshops/data";
import { panelsMockData } from "@/components/panels/panelsData"; // Import panels mock data
import RegisterButton from "@/components/workshops/RegisterButton";
import { IWorkShop } from "@/components/workshops/types";
import WorkshopList from "@/components/workshops/WorkshopList";
import PanelList from "@/components/panels/PanelList"; // Import the PanelList component

export default async function Page({ params }: { params: { day: string } }) {
  const day = params.day;
  const workshops = await getWorkshopsAsync(day);
  const panels = panelsMockData[day] || []; // Get panels for the day, default to empty array if no panels exist
  const otherDays: Record<string, { slug: string; label: string }> = {
    day1: { slug: "day2", label: "12 Jan" },
    day2: { slug: "day1", label: "11 Jan" },
  };
  const otherDay = otherDays[day];

  return (
    <div className="bg-custom-background min-h-screen p-8">
      {/* DAY label at the top */}
      <h1 className="text-2xl text-center text-white font-bold mb-8">
        <div className="[text-shadow:_4px_3px_0px_#000000] text-5xl">
          {getDayString(day)} {/* Show the dynamic day title */}
        </div>
      </h1>

      {/* Workshops Section */}
      <h2 className="text-xl text-center text-white font-semibold mb-4">
        <div className="[text-shadow:_4px_3px_0px_#000000] text-3xl">
          {"WORKSHOPS, PANEL DISCUSSIONS & TALKS"}
        </div>
      </h2>
      {workshops.length > 0 ? (
        <WorkshopList workshops={workshops} />
      ) : (
        <p className="text-2xl text-center text-white font-semibold mt-12">To be released</p>
      )}

      <div className="flex justify-center mt-12">
        <a
          href="https://docs.google.com/forms/d/e/1FAIpQLSdYigIenitiWWPKj7WvBi8ZvRkjEzXI27pg9vQ9pYxDKEznDg/viewform?usp=dialog"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#FFA200] text-[#0B2858] font-bold text-lg rounded-full px-10 py-4 shadow-md hover:brightness-95 transition"
        >
          Register Your Interest Here!
        </a>
      </div>

      {otherDay && (
        <div className="flex justify-center mt-6">
          <Link
            href={`/workshops/${otherDay.slug}`}
            className="text-white font-semibold text-lg underline underline-offset-4 hover:text-[#FFA200] transition"
          >
            View lineup for {otherDay.label}
          </Link>
        </div>
      )}
    </div>
  );
  // return ( //TODO: change back when workshop data is set
  //   <div className="bg-custom-background min-h-screen p-8 flex items-center justify-center">
  //     <h1 className="text-4xl text-white font-bold [text-shadow:_4px_3px_0px_#000000]">
  //       To be released
  //     </h1>
  //   </div>
  // );
}

function getDayString(day: string): string {
  const dayMappings: Record<string, string> = {
    "day1": "11 Jan 2027",
    "day2": "12 Jan 2027",
  };
  return dayMappings[day] || day;
}

async function getWorkshopsAsync(day: string): Promise<IWorkShop[]> {
  const workshops: IWorkShop[] | null = workshopsMockData[day];
  if (workshops == null) return [];
  return workshops;
}