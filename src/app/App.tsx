import { useState } from "react";
import { PhoneFrame } from "@/app/layouts/PhoneFrame";
import { DevPanel } from "@/components/dev/DevPanel";
import { GroupScreen } from "@/features/group/GroupScreen";
import { RecordScreen } from "@/features/record/RecordScreen";
import { RevealScreen } from "@/features/reveal/RevealScreen";
import { TodayScreen } from "@/features/today/TodayScreen";
import type { Tab } from "@/types";

export default function App() {
  const [tab, setTab] = useState<Tab>("today");

  return (
    <>
      <PhoneFrame tab={tab} onTabChange={setTab}>
        <div hidden={tab !== "today"} className="h-full">
          <TodayScreen
            onGoRecord={() => setTab("record")}
            onGoGroup={() => setTab("group")}
          />
        </div>
        <div hidden={tab !== "record"} className="h-full">
          <RecordScreen />
        </div>
        <div hidden={tab !== "reveal"} className="h-full">
          <RevealScreen />
        </div>
        <div hidden={tab !== "group"} className="h-full">
          <GroupScreen />
        </div>
      </PhoneFrame>

      <DevPanel onNavigateTab={setTab} />
    </>
  );
}
