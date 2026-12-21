import DemoDaySchedule from "@/components/panels/DemoDaySchedule";

export default function Page() {
  return (
    <div className="bg-custom-background min-h-screen p-8">
      {/* Title */}
      <h1 className="text-2xl text-center text-white font-bold mb-8">
        <div className="[text-shadow:_4px_3px_0px_#000000] text-5xl">
          {getPanelDayString()}
        </div>
      </h1>

      {/* Schedule Section */}
      <h2 className="text-xl text-center text-white font-semibold mb-8">
        <div className="[text-shadow:_4px_3px_0px_#000000] text-3xl">
          {"SCHEDULE"}
        </div>
      </h2>

      <div className="w-full sm:w-11/12 lg:w-8/12 mx-auto">
        <DemoDaySchedule />
      </div>
    </div>
  );
}

function getPanelDayString(): string {
  // change this to the actual date of the panel day
  return "13 Jan 2027";
}
