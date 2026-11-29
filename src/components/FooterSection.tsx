"use client";

import { usePathname } from "next/navigation";
import { useLanguage } from "@/i18n/LanguageContext";

const FOOTER_DATA: Record<string, {
  specUrl: string;
  specLabel: string;
  noteKey: string;
  activationUrl?: string;
  activationLabelKey?: string;
}> = {
  "/mip-8": {
    specUrl: "https://github.com/monad-crypto/MIPs/blob/main/MIPs/MIP-8.md",
    specLabel: "MIP-8 on GitHub",
    noteKey: "footer.mip8Note",
  },
  "/mip-3": {
    specUrl: "https://github.com/monad-crypto/MIPs/blob/main/MIPs/MIP-3.md",
    specLabel: "MIP-3 on GitHub",
    noteKey: "footer.mip3Note",
  },
  "/mip-4": {
    specUrl: "https://github.com/monad-crypto/MIPs/blob/main/MIPs/MIP-4.md",
    specLabel: "MIP-4 on GitHub",
    noteKey: "footer.mip4Note",
  },
  "/mip-7": {
    specUrl: "https://github.com/monad-crypto/MIPs/blob/main/MIPs/MIP-7.md",
    specLabel: "MIP-7 on GitHub",
    noteKey: "footer.mip7Note",
  },
  "/mip-10": {
    specUrl:
      "https://github.com/monad-crypto/MIPs/blob/fb172f8b85f85156c463f2496b056fc030c6b16c/MIPs/MIP-10.md",
    specLabel: "MIP-10 on GitHub",
    noteKey: "footer.mip10Note",
    activationUrl:
      "https://docs.monad.xyz/developer-essentials/changelog/releases#v0-16-2",
    activationLabelKey: "footer.mip10RolloutSource",
  },
  "/mip-11": {
    specUrl:
      "https://github.com/monad-crypto/MIPs/blob/fb172f8b85f85156c463f2496b056fc030c6b16c/MIPs/MIP-11.md",
    specLabel: "MIP-11 on GitHub",
    noteKey: "footer.mip11Note",
  },
  "/mip-12": {
    specUrl:
      "https://github.com/monad-crypto/MIPs/blob/fb172f8b85f85156c463f2496b056fc030c6b16c/MIPs/MIP-12.md",
    specLabel: "MIP-12 on GitHub",
    noteKey: "footer.mip12Note",
    activationUrl:
      "https://docs.monad.xyz/developer-essentials/changelog/releases#v0-15-1",
  },
  "/mip-15": {
    specUrl:
      "https://github.com/monad-crypto/MIPs/blob/fb172f8b85f85156c463f2496b056fc030c6b16c/MIPs/MIP-15.md",
    specLabel: "MIP-15 on GitHub",
    noteKey: "footer.mip15Note",
  },
  "/mip-16": {
    specUrl:
      "https://github.com/monad-crypto/MIPs/blob/fb172f8b85f85156c463f2496b056fc030c6b16c/MIPs/MIP-16.md",
    specLabel: "MIP-16 on GitHub",
    noteKey: "footer.mip16Note",
  },
  "/mip-18": {
    specUrl:
      "https://github.com/monad-crypto/MIPs/blob/fb172f8b85f85156c463f2496b056fc030c6b16c/MIPs/MIP-18.md",
    specLabel: "MIP-18 on GitHub",
    noteKey: "footer.mip18Note",
  },
  "/mip-19": {
    specUrl:
      "https://github.com/monad-crypto/MIPs/blob/fb172f8b85f85156c463f2496b056fc030c6b16c/MIPs/MIP-19.md",
    specLabel: "MIP-19 on GitHub",
    noteKey: "footer.mip19Note",
  },
  "/mip-20": {
    specUrl:
      "https://github.com/monad-crypto/MIPs/blob/fb172f8b85f85156c463f2496b056fc030c6b16c/MIPs/MIP-20.md",
    specLabel: "MIP-20 on GitHub",
    noteKey: "footer.mip20Note",
  },
  "/mip-21": {
    specUrl:
      "https://github.com/monad-crypto/MIPs/blob/fb172f8b85f85156c463f2496b056fc030c6b16c/MIPs/MIP-21.md",
    specLabel: "MIP-21 on GitHub",
    noteKey: "footer.mip21Note",
  },
  "/mip-23": {
    specUrl:
      "https://github.com/monad-crypto/MIPs/blob/fb172f8b85f85156c463f2496b056fc030c6b16c/MIPs/MIP-23.md",
    specLabel: "MIP-23 on GitHub",
    noteKey: "footer.mip23Note",
  },
  "/mip-24": {
    specUrl:
      "https://github.com/monad-crypto/MIPs/blob/fb172f8b85f85156c463f2496b056fc030c6b16c/MIPs/MIP-24.md",
    specLabel: "MIP-24 on GitHub",
    noteKey: "footer.mip24Note",
  },
};

export default function FooterSection() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const data = FOOTER_DATA[pathname] || FOOTER_DATA["/mip-8"];

  return (
    <footer className="py-16 px-6 bg-text-primary text-surface">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
          <div>
            <p className="font-mono text-xs tracking-wider uppercase text-surface/50 mb-3">
              {t("footer.readSpec")}
            </p>
            <a
              href={data.specUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-surface/80 hover:text-surface transition-colors underline underline-offset-4 decoration-surface/20 hover:decoration-surface/60"
            >
              {data.specLabel} →
            </a>
            {data.activationUrl && (
              <a
                href={data.activationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 block text-sm text-surface/80 hover:text-surface transition-colors underline underline-offset-4 decoration-surface/20 hover:decoration-surface/60"
              >
                {t(data.activationLabelKey ?? "footer.mip12ActivationSource")} →
              </a>
            )}
          </div>
          <div>
            <p className="font-mono text-xs tracking-wider uppercase text-surface/50 mb-3">
              {t("footer.about")}
            </p>
            <p className="text-sm text-surface/60">
              {t(data.noteKey)}
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-surface/10 flex items-center justify-center">
          <p className="font-mono text-xs text-surface/30">
            {t("footer.madeBy")}{" "}
            <a
              href="https://x.com/port_dev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-surface/50 hover:text-surface transition-colors underline underline-offset-2"
            >
              port
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
