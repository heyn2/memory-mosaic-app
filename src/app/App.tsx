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
        {tab === "today" && (
          <TodayScreen
            onGoRecord={() => setTab("record")}
            onGoGroup={() => setTab("group")}
          />
        )}
        {tab === "record" && <RecordScreen />}
        {tab === "reveal" && <RevealScreen />}
        {tab === "group" && <GroupScreen />}
      </PhoneFrame>

      <DevPanel onNavigateTab={setTab} />
    </>
  );
}
