import type { Metadata } from "next";
import DraftHero from "@/components/draft/DraftHero";
import RowsSection from "@/components/draft/RowsSection";
import GasSection from "@/components/mip24/GasSection";
import DraftTakeaways from "@/components/draft/DraftTakeaways";
import DiscussionCtaSection from "@/components/DiscussionCtaSection";
import FooterSection from "@/components/FooterSection";

const DESCRIPTION =
  "MIP-24 is a Draft. See what a post-quantum SLH-DSA signature check would cost at precompile 0x1002, how its input is laid out, and why this parameter set was chosen.";

export const metadata: Metadata = {
  title: "MIP-24: SLH-DSA Verification Precompile",
  description: DESCRIPTION,
  alternates: { canonical: "/mip-24" },
  openGraph: {
    title: "MIP-24: SLH-DSA Verification Precompile",
    description: DESCRIPTION,
    url: "/mip-24",
  },
};

export default function Mip24Page() {
  return (
    <main>
      <DraftHero ns="mip24" tiles={["address", "size", "gas"]} />
      <GasSection />
      <RowsSection ns="mip24" section="io" rows={["pubkey", "signature", "message", "output", "absent"]} alt />
      <RowsSection ns="mip24" section="why" rows={["hash", "small", "sha2", "unmodified"]} />
      <DraftTakeaways ns="mip24" />
      <DiscussionCtaSection />
      <FooterSection />
    </main>
  );
}
