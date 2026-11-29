"use client";

import { usePathname } from "next/navigation";
import { useLanguage } from "@/i18n/LanguageContext";

const SPEC_URLS: Record<string, { url: string; mip: string }> = {
  "/mip-3": {
    url: "https://github.com/monad-crypto/MIPs/blob/main/MIPs/MIP-3.md",
    mip: "MIP-3",
  },
  "/mip-4": {
    url: "https://github.com/monad-crypto/MIPs/blob/main/MIPs/MIP-4.md",
    mip: "MIP-4",
  },
  "/mip-7": {
    url: "https://github.com/monad-crypto/MIPs/blob/main/MIPs/MIP-7.md",
    mip: "MIP-7",
  },
  "/mip-8": {
    url: "https://github.com/monad-crypto/MIPs/blob/main/MIPs/MIP-8.md",
    mip: "MIP-8",
  },
  "/mip-10": {
    url: "https://github.com/monad-crypto/MIPs/blob/fb172f8b85f85156c463f2496b056fc030c6b16c/MIPs/MIP-10.md",
    mip: "MIP-10",
  },
  "/mip-11": {
    url: "https://github.com/monad-crypto/MIPs/blob/fb172f8b85f85156c463f2496b056fc030c6b16c/MIPs/MIP-11.md",
    mip: "MIP-11",
  },
  "/mip-12": {
    url: "https://github.com/monad-crypto/MIPs/blob/fb172f8b85f85156c463f2496b056fc030c6b16c/MIPs/MIP-12.md",
    mip: "MIP-12",
  },
  "/mip-15": {
    url: "https://github.com/monad-crypto/MIPs/blob/fb172f8b85f85156c463f2496b056fc030c6b16c/MIPs/MIP-15.md",
    mip: "MIP-15",
  },
  "/mip-16": {
    url: "https://github.com/monad-crypto/MIPs/blob/fb172f8b85f85156c463f2496b056fc030c6b16c/MIPs/MIP-16.md",
    mip: "MIP-16",
  },
  "/mip-18": {
    url: "https://github.com/monad-crypto/MIPs/blob/fb172f8b85f85156c463f2496b056fc030c6b16c/MIPs/MIP-18.md",
    mip: "MIP-18",
  },
};

export default function SpecDisclaimer() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const data = SPEC_URLS[pathname];
  if (!data) return null;

  return (
    <p className="font-mono text-[11px] text-text-tertiary mt-8 max-w-xl mx-auto text-center leading-relaxed">
      {t("specDisclaimer.prefix")}
      <a
        href={data.url}
        target="_blank"
        rel="noopener noreferrer"
        className="underline underline-offset-2 decoration-text-tertiary/40 hover:text-text-secondary hover:decoration-text-secondary transition-colors"
      >
        {data.mip}
      </a>
      {t("specDisclaimer.suffix")}
    </p>
  );
}
