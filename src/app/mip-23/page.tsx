import type { Metadata } from "next";
import DraftHero from "@/components/draft/DraftHero";
import RowsSection from "@/components/draft/RowsSection";
import ReserveScheduleSection from "@/components/mip23/ReserveScheduleSection";
import DraftTakeaways from "@/components/draft/DraftTakeaways";
import DiscussionCtaSection from "@/components/DiscussionCtaSection";
import FooterSection from "@/components/FooterSection";

const DESCRIPTION =
  "MIP-23 is a Draft. Step through blocks to see when a new reserve balance takes effect, what the precompile returns, and how consensus treats reductions and increases.";

export const metadata: Metadata = {
  title: "MIP-23: Account-configurable Reserve Balance",
  description: DESCRIPTION,
  alternates: { canonical: "/mip-23" },
  openGraph: {
    title: "MIP-23: Account-configurable Reserve Balance",
    description: DESCRIPTION,
    url: "/mip-23",
  },
};

export default function Mip23Page() {
  return (
    <main>
      <DraftHero ns="mip23" tiles={["default", "range", "delay"]} />
      <ReserveScheduleSection />
      <RowsSection ns="mip23" section="methods" rows={["getK", "get", "set", "context"]} alt />
      <RowsSection ns="mip23" section="consensus" rows={["reduce", "increase", "execution", "contracts"]} />
      <DraftTakeaways ns="mip23" />
      <DiscussionCtaSection />
      <FooterSection />
    </main>
  );
}
