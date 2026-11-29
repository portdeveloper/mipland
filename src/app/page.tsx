import type { Metadata } from "next";
import HomeContent from "@/components/HomeContent";
import { getMipIndex } from "@/lib/mip-index";
import { absoluteUrl } from "@/lib/site";

// Re-render daily so the proposal index picks up upstream status changes.
export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Monad Improvement Proposals (MIPs), Explained | MIP Land",
  description:
    "Explore interactive, plain-language explainers for Monad Improvement Proposals, including MIP-3, MIP-4, MIP-7, MIP-8, MIP-10, MIP-11, MIP-12, MIP-15, MIP-16, MIP-18, MIP-19, MIP-20, MIP-21, MIP-23, and MIP-24.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Monad Improvement Proposals (MIPs), Explained | MIP Land",
    description:
      "Explore interactive, plain-language explainers for Monad Improvement Proposals through visualizations, calculators, and real examples.",
    url: "/",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${absoluteUrl("/")}#website`,
      url: absoluteUrl("/"),
      name: "MIP Land",
      description:
        "Interactive, plain-language explainers for Monad Improvement Proposals and blockchain research.",
      inLanguage: ["en", "zh"],
      publisher: { "@id": `${absoluteUrl("/about")}#maintainer` },
    },
    {
      "@type": "Person",
      "@id": `${absoluteUrl("/about")}#maintainer`,
      name: "port",
      url: absoluteUrl("/about"),
      sameAs: ["https://x.com/port_dev"],
    },
    {
      "@type": "CollectionPage",
      "@id": `${absoluteUrl("/")}#collection`,
      url: absoluteUrl("/"),
      name: "Monad Improvement Proposals, explained visually",
      isPartOf: { "@id": `${absoluteUrl("/")}#website` },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: [
          ["MIP-8: Page-ified Storage", "/mip-8"],
          ["MIP-3: Linear Memory", "/mip-3"],
          ["MIP-4: Reserve Balance Introspection", "/mip-4"],
          ["MIP-7: Extension Opcodes", "/mip-7"],
          ["MIP-10: Deterministic RaptorCast", "/mip-10"],
          ["MIP-11: Automatic Priority Fee Distribution", "/mip-11"],
          ["MIP-12: Decrease Block Time", "/mip-12"],
          ["MIP-15: Glamsterdam EIP Activation", "/mip-15"],
          ["MIP-16: JSON-RPC Query Methods", "/mip-16"],
          ["MIP-18: Call Stack Introspection Opcodes", "/mip-18"],
          ["MIP-19: Reserve Balance-Compatible SETCODEFROM Opcode", "/mip-19"],
          ["MIP-20: Linear Code-Loading Costs", "/mip-20"],
          ["MIP-21: Large Contract Deployment Opcode", "/mip-21"],
          ["MIP-23: Account-configurable Reserve Balance", "/mip-23"],
          ["MIP-24: SLH-DSA Verification Precompile", "/mip-24"],
        ].map(([name, path], index) => ({
          "@type": "ListItem",
          position: index + 1,
          name,
          url: absoluteUrl(path),
        })),
      },
    },
  ],
};

export default async function HomePage() {
  const { entries } = await getMipIndex();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <HomeContent mipIndex={entries} />
    </>
  );
}
