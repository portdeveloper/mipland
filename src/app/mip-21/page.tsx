import type { Metadata } from "next";
import DraftHero from "@/components/draft/DraftHero";
import RowsSection from "@/components/draft/RowsSection";
import DepositSection from "@/components/mip21/DepositSection";
import DraftTakeaways from "@/components/draft/DraftTakeaways";
import DiscussionCtaSection from "@/components/DiscussionCtaSection";
import FooterSection from "@/components/FooterSection";

const DESCRIPTION =
  "MIP-21 is a Draft. Pick a code size and base fee to see how CREATEBIG splits the code deposit between gas and MON, and why contracts could reach 256 KiB.";

export const metadata: Metadata = {
  title: "MIP-21: Large Contract Deployment Opcode",
  description: DESCRIPTION,
  alternates: { canonical: "/mip-21" },
  openGraph: {
    title: "MIP-21: Large Contract Deployment Opcode",
    description: DESCRIPTION,
    url: "/mip-21",
  },
};

export default function Mip21Page() {
  return (
    <main>
      <DraftHero ns="mip21" tiles={["opcode", "split", "limit"]} />
      <DepositSection />
      <RowsSection ns="mip21" section="flow" rows={["s1", "s2", "s3", "s4", "s5"]} numbered alt />
      <RowsSection ns="mip21" section="growth" rows={["current", "mip", "full", "price"]} />
      <DraftTakeaways ns="mip21" />
      <DiscussionCtaSection />
      <FooterSection />
    </main>
  );
}
