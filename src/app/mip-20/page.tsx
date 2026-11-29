import type { Metadata } from "next";
import DraftHero from "@/components/draft/DraftHero";
import RowsSection from "@/components/draft/RowsSection";
import DraftTakeaways from "@/components/draft/DraftTakeaways";
import DiscussionCtaSection from "@/components/DiscussionCtaSection";
import FooterSection from "@/components/FooterSection";

const DESCRIPTION =
  "MIP-20 is a Draft. See which operations load contract code, how the proposed charge grows with code size, and how the separate warm code set works.";

export const metadata: Metadata = {
  title: "MIP-20: Linear Code-Loading Costs",
  description: DESCRIPTION,
  alternates: { canonical: "/mip-20" },
  openGraph: {
    title: "MIP-20: Linear Code-Loading Costs",
    description: DESCRIPTION,
    url: "/mip-20",
  },
};

export default function Mip20Page() {
  return (
    <main>
      <DraftHero ns="mip20" tiles={["flat", "formula", "tbd"]} />
      <RowsSection ns="mip20" section="ops" rows={["calls", "extcodecopy", "to", "notLoads", "empty"]} alt />
      <RowsSection ns="mip20" section="warm" rows={["hash", "separate", "created", "accessList", "revert"]} />
      <DraftTakeaways ns="mip20" />
      <DiscussionCtaSection />
      <FooterSection />
    </main>
  );
}
