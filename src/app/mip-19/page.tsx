import type { Metadata } from "next";
import DraftHero from "@/components/draft/DraftHero";
import RowsSection from "@/components/draft/RowsSection";
import DraftTakeaways from "@/components/draft/DraftTakeaways";
import DiscussionCtaSection from "@/components/DiscussionCtaSection";
import FooterSection from "@/components/FooterSection";

const DESCRIPTION =
  "MIP-19 is a Draft. See why an EOA that adopts contract code needs extra reserve balance rules on Monad, who may run SETCODEFROM, and what happens to its in-flight transactions.";

export const metadata: Metadata = {
  title: "MIP-19: Reserve Balance-Compatible SETCODEFROM Opcode",
  description: DESCRIPTION,
  alternates: { canonical: "/mip-19" },
  openGraph: {
    title: "MIP-19: Reserve Balance-Compatible SETCODEFROM Opcode",
    description: DESCRIPTION,
    url: "/mip-19",
  },
};

export default function Mip19Page() {
  return (
    <main>
      <DraftHero ns="mip19" tiles={["opcode", "window", "requires"]} />
      <RowsSection ns="mip19" section="problem" rows={["lag", "exempt", "inflight"]} alt />
      <RowsSection ns="mip19" section="rules" rows={["sender", "zero", "other", "create"]} />
      <RowsSection ns="mip19" section="inflight" rows={["s1", "s2", "s3", "s4", "s5"]} numbered alt />
      <DraftTakeaways ns="mip19" />
      <DiscussionCtaSection />
      <FooterSection />
    </main>
  );
}
